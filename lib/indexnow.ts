import 'server-only';
import { SITE_URL } from './seo';

// IndexNow: tells Naver and Bing (and the other IndexNow engines) that pages changed, so
// new fair dates show up in search sooner. Google doesn't take IndexNow; it reads the
// sitemap's lastmod. The key is public by design and must match public/<key>.txt.
export const INDEXNOW_KEY = '98312039bde43a5719a7252e374705e7';

const ENDPOINTS = ['https://searchadvisor.naver.com/indexnow', 'https://api.indexnow.org/indexnow'];

export async function submitIndexNow(paths: string[]) {
    // Only the live site; local and preview builds would announce URLs that didn't change.
    if (process.env.VERCEL_ENV !== 'production') return;
    const body = JSON.stringify({
        host: new URL(SITE_URL).host,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList: paths.map((p) => `${SITE_URL}${p === '/' ? '' : p}`),
    });
    await Promise.all(
        ENDPOINTS.map(async (endpoint) => {
            try {
                const res = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json; charset=utf-8' },
                    body,
                });
                if (!res.ok) console.error('IndexNow 실패:', endpoint, res.status, await res.text());
            } catch (e) {
                console.error('IndexNow 실패:', endpoint, e instanceof Error ? e.message : e);
            }
        }),
    );
}
