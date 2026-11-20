import 'server-only';
import { getSiteContent } from './content';
import { REGIONS } from './regions';
import { fairDates, kstToday } from './seo';

// Every region's fair with its content, sorted by start date (undated ones last).
// Shared by "/" and "/schedule".
export async function loadFairs() {
    const [today, fairs] = await Promise.all([
        kstToday(),
        Promise.all(REGIONS.map(async (r) => ({ ...r, ...(await getSiteContent(r.id)) }))),
    ]);
    const withDates = fairs.map((f) => ({ ...f, dates: fairDates(f.event.dateMain, today) }));
    return withDates.sort((a, b) =>
        (a.dates?.startDate ?? '9999').localeCompare(b.dates?.startDate ?? '9999'),
    );
}

// Start date as written ("10.24"), or null while the date is "일정 추후 안내".
export const startLabel = (dateMain: string) => dateMain.match(/\d{1,2}\.\d{1,2}/)?.[0] ?? null;
