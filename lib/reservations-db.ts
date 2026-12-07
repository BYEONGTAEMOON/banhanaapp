import 'server-only';
import { RESERVATIONS_FILE, readJson, updateJson } from './local-store';
import { isRegion } from './regions';
import { RESERVATION_STATUSES, type Reservation, type ReservationStatus } from './reservations';
import { db, isDbConfigured } from './db';

// Reservation storage: Postgres when configured, otherwise data/reservations.json.

export type ReservationFilter = { q?: string; status?: string; region?: string; since?: string };
export type NewReservation = Pick<
    Reservation,
    'region' | 'name' | 'phone' | 'wedding_month' | 'visit_day' | 'agree_marketing' | 'source'
>;
export type ReservationPatch = Partial<Pick<Reservation, 'status' | 'memo'>>;

type LocalStore = { nextId: number; rows: (Reservation & { agree_privacy: boolean })[] };
const EMPTY: LocalStore = { nextId: 1, rows: [] };

const validStatus = (s?: string) =>
    RESERVATION_STATUSES.includes(s as ReservationStatus) ? (s as ReservationStatus) : undefined;

// Search text is reduced to letters, digits, spaces and hyphens (no LIKE wildcards).
const cleanQuery = (q?: string) =>
    (q ?? '').replace(/[^\p{L}\p{N}\s-]/gu, '').trim().slice(0, 30);

// Phone numbers are stored with hyphens; let "01012345678" match "010-1234-5678".
const phonePattern = (q: string) => {
    const digits = q.replace(/\D/g, '');
    return /^[\d\s-]+$/.test(q) && digits ? digits.split('').join('-?') : null;
};

type Row = Omit<Reservation, 'created_at'> & { created_at: Date };
const toReservation = (r: Row): Reservation => ({ ...r, created_at: r.created_at.toISOString() });

const COLUMNS = 'id::int as id, created_at, region, name, phone, wedding_month, visit_day, agree_marketing, status, memo, source';

async function dbQuery(filter: ReservationFilter, from: number, to: number) {
    const sql = await db();
    const conds = [sql`true`];
    const status = validStatus(filter.status);
    if (status) conds.push(sql`status = ${status}`);
    if (isRegion(filter.region)) conds.push(sql`region = ${filter.region}`);
    if (filter.since) conds.push(sql`created_at >= ${filter.since}`);
    const q = cleanQuery(filter.q);
    if (q) {
        const pattern = phonePattern(q);
        conds.push(pattern ? sql`phone ~* ${pattern}` : sql`(name ilike ${`%${q}%`} or memo ilike ${`%${q}%`})`);
    }
    const where = conds.reduce((acc, c) => sql`${acc} and ${c}`);
    const [rows, [{ count }]] = await Promise.all([
        sql<Row[]>`
            select ${sql.unsafe(COLUMNS)} from reservations where ${where}
            order by created_at desc offset ${from} limit ${to - from + 1}`,
        sql<{ count: number }[]>`select count(*)::int as count from reservations where ${where}`,
    ]);
    return { rows: rows.map(toReservation), count };
}

async function localFiltered(filter: ReservationFilter): Promise<Reservation[]> {
    const { rows } = await readJson(RESERVATIONS_FILE, EMPTY);
    const status = validStatus(filter.status);
    const q = cleanQuery(filter.q);
    const pattern = q ? phonePattern(q) : null;
    const phoneRe = pattern ? new RegExp(pattern) : null;

    return rows
        .filter((r) => !status || r.status === status)
        .filter((r) => !isRegion(filter.region) || (r.region ?? 'daegu') === filter.region)
        .filter((r) => !filter.since || r.created_at >= filter.since)
        .filter((r) => {
            if (!q) return true;
            if (phoneRe) return phoneRe.test(r.phone);
            return r.name.includes(q) || r.memo.includes(q);
        })
        .sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function listReservations(filter: ReservationFilter, from: number, to: number) {
    if (!isDbConfigured) {
        const all = await localFiltered(filter);
        return { rows: all.slice(from, to + 1), count: all.length };
    }
    return dbQuery(filter, from, to);
}

export async function countReservations(filter: ReservationFilter) {
    return (await listReservations(filter, 0, 0)).count;
}

export async function allReservations(filter: ReservationFilter) {
    if (!isDbConfigured) return localFiltered(filter);
    const rows: Reservation[] = [];
    for (let from = 0; ; from += 1000) {
        const page = await dbQuery(filter, from, from + 999);
        rows.push(...page.rows);
        if (page.rows.length < 1000) return rows;
    }
}

export async function hasRecentReservation(phone: string, region: string, since: string) {
    if (!isDbConfigured) {
        const { rows } = await readJson(RESERVATIONS_FILE, EMPTY);
        return rows.some((r) => r.phone === phone && (r.region ?? 'daegu') === region && r.created_at >= since);
    }
    const sql = await db();
    const rows = await sql`
        select 1 from reservations
        where phone = ${phone} and region = ${region} and created_at >= ${since} limit 1`;
    return rows.length > 0;
}

export async function insertReservation(input: NewReservation) {
    if (!isDbConfigured) {
        await updateJson(RESERVATIONS_FILE, EMPTY, ({ nextId, rows }) => ({
            nextId: nextId + 1,
            rows: [
                ...rows,
                {
                    ...input,
                    id: nextId,
                    created_at: new Date().toISOString(),
                    agree_privacy: true,
                    status: 'new' as const,
                    memo: '',
                },
            ],
        }));
        return;
    }
    const sql = await db();
    await sql`
        insert into reservations
            (region, name, phone, wedding_month, visit_day, agree_privacy, agree_marketing, source)
        values (${input.region}, ${input.name}, ${input.phone}, ${input.wedding_month}, ${input.visit_day},
            true, ${input.agree_marketing}, ${input.source ? sql.json(input.source) : null})`;
}

export async function updateReservationRow(id: number, patch: ReservationPatch) {
    if (!isDbConfigured) {
        await updateJson(RESERVATIONS_FILE, EMPTY, (store) => ({
            ...store,
            rows: store.rows.map((r) => (r.id === id ? { ...r, ...patch } : r)),
        }));
        return;
    }
    const sql = await db();
    if (patch.status !== undefined) await sql`update reservations set status = ${patch.status} where id = ${id}`;
    if (patch.memo !== undefined) await sql`update reservations set memo = ${patch.memo} where id = ${id}`;
}

export async function deleteReservationRow(id: number) {
    if (!isDbConfigured) {
        await updateJson(RESERVATIONS_FILE, EMPTY, (store) => ({
            ...store,
            rows: store.rows.filter((r) => r.id !== id),
        }));
        return;
    }
    const sql = await db();
    await sql`delete from reservations where id = ${id}`;
}
