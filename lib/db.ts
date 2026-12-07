import 'server-only';
import postgres from 'postgres';

// Postgres (Vercel → Storage → Prisma Postgres, or any Postgres). Vercel sets DATABASE_URL
// and POSTGRES_URL; the prisma+postgres:// Accelerate URL isn't a plain Postgres address.
const url = [process.env.DATABASE_URL, process.env.POSTGRES_URL].find((u) =>
    /^postgres(ql)?:\/\//.test(u ?? ''),
);

export const isDbConfigured = Boolean(url);

let client: postgres.Sql | null = null;
let ready: Promise<void> | null = null;

// Creates the tables on first use, so a new database needs no setup step.
async function ensureSchema(sql: postgres.Sql) {
    await sql`
        create table if not exists site_content (
            key text primary key,
            value jsonb not null,
            updated_at timestamptz not null default now()
        )`;
    await sql`
        create table if not exists reservations (
            id bigint generated always as identity primary key,
            created_at timestamptz not null default now(),
            name text not null,
            phone text not null,
            wedding_month text not null,
            visit_day text not null,
            agree_privacy boolean not null default true,
            agree_marketing boolean not null default false,
            region text not null default 'daegu',
            status text not null default 'new'
                check (status in ('new', 'contacted', 'visited', 'cancelled')),
            memo text not null default '',
            source jsonb
        )`;
    await sql`create index if not exists reservations_created_at_idx on reservations (created_at desc)`;
}

export async function db(): Promise<postgres.Sql> {
    if (!url) throw new Error('데이터베이스가 설정되지 않았습니다. DATABASE_URL을 확인하세요.');
    if (!client) {
        client = postgres(url, {
            ssl: /localhost|127\.0\.0\.1/.test(url) ? false : 'require',
            // `next build` prerenders in many worker processes at once; keep each to one
            // connection so the database's connection limit isn't exhausted.
            max: process.env.NEXT_PHASE === 'phase-production-build' ? 1 : 5,
            idle_timeout: 20,
            onnotice: () => {},
        });
    }
    const sql = client;
    ready ??= ensureSchema(sql).catch((e) => {
        ready = null;
        throw e;
    });
    await ready;
    return sql;
}

// JSON documents stored in site_content under a key.
export async function getDoc<T>(key: string): Promise<T | undefined> {
    const sql = await db();
    const rows = await sql<{ value: T }[]>`select value from site_content where key = ${key}`;
    return rows[0]?.value;
}

export async function setDoc(key: string, value: unknown) {
    const sql = await db();
    await sql`
        insert into site_content (key, value, updated_at)
        values (${key}, ${sql.json(value as postgres.JSONValue)}, now())
        on conflict (key) do update set value = excluded.value, updated_at = excluded.updated_at`;
}
