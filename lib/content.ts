import 'server-only';
import { cacheLife, cacheTag } from 'next/cache';
import { CONTENT_FILE, readJson, updateJson } from './local-store';
import type { RegionId } from './regions';
import {
    defaultContent,
    SECTION_KEYS,
    sanitize,
    type SectionKey,
    type SiteContent,
} from './site-content';
import { db, isDbConfigured, setDoc } from './db';

export const CONTENT_TAG = 'site-content';

// Each section is stored under "<region>:<section>", e.g. "ulsan:location".
const storageKey = (region: RegionId, key: SectionKey) => `${region}:${key}`;

type StoredSections = Record<string, unknown>;

async function readStored(region: RegionId): Promise<StoredSections> {
    if (!isDbConfigured) return readJson<StoredSections>(CONTENT_FILE, {});

    try {
        const sql = await db();
        const rows = await sql<{ key: string; value: unknown }[]>`
            select key, value from site_content where key like ${`${region}:%`}`;
        return Object.fromEntries(rows.map((row) => [row.key, row.value]));
    } catch (e) {
        console.error('site_content 조회 실패:', (e as Error).message);
        return {};
    }
}

// Stored sections override the region's defaults one by one; missing or broken ones fall back.
async function readContent(region: RegionId): Promise<SiteContent> {
    const stored = await readStored(region);
    const content = { ...defaultContent(region) };
    for (const key of SECTION_KEYS) {
        const value = stored[storageKey(region, key)];
        if (value !== undefined) Object.assign(content, { [key]: sanitize[key](value) });
    }
    return content;
}

// Public pages: cached in the static shell until an admin save calls updateTag(CONTENT_TAG).
export async function getSiteContent(region: RegionId): Promise<SiteContent> {
    'use cache';
    cacheLife('max');
    cacheTag(CONTENT_TAG);
    return readContent(region);
}

// Admin editors: always read the latest stored values.
export const getSiteContentFresh = readContent;

// When a region's content was last saved from the admin (ISO time), for RSS pubDate and
// sitemap lastmod. Null in local storage mode or before anything was saved.
export async function getContentUpdatedAt(region: RegionId): Promise<string | null> {
    'use cache';
    cacheLife('max');
    cacheTag(CONTENT_TAG);
    if (!isDbConfigured) return null;
    try {
        const sql = await db();
        const rows = await sql<{ updated_at: Date | null }[]>`
            select max(updated_at) as updated_at from site_content where key like ${`${region}:%`}`;
        return rows[0]?.updated_at?.toISOString() ?? null;
    } catch (e) {
        console.error('site_content 수정 시각 조회 실패:', (e as Error).message);
        return null;
    }
}

export async function saveSection<K extends SectionKey>(
    region: RegionId,
    key: K,
    value: SiteContent[K],
) {
    const id = storageKey(region, key);
    if (!isDbConfigured) {
        await updateJson<StoredSections>(CONTENT_FILE, {}, (data) => ({ ...data, [id]: value }));
        return;
    }
    await setDoc(id, value);
}
