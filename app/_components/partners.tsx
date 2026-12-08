import Image from 'next/image';
import type { PartnerCategory } from '@/lib/site-content';

// One half of the track must be wider than its row (at most ~1200px), so short lists repeat.
// The whole track is then doubled and slid by -50% for a seamless loop.
const MIN_HALF_WIDTH = 1200;
const MIN_ITEM_WIDTH = 220;
// Same scroll speed on every row, whatever its length.
const SECONDS_PER_ITEM = 4;

export function Partners({ categories }: { categories: PartnerCategory[] }) {
    return (
        <div className="flex flex-col gap-6">
            {categories.filter((c) => c.items.length).map((c, row) => {
                const repeat = Math.ceil(MIN_HALF_WIDTH / (c.items.length * MIN_ITEM_WIDTH));
                const items = Array.from({ length: repeat }, () => c.items).flat();
                return (
                    <div
                        key={c.id}
                        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6"
                    >
                        <div className="flex flex-none items-baseline gap-2 sm:w-[112px] sm:flex-col sm:items-center sm:gap-1 sm:rounded sm:border sm:border-line sm:bg-paper sm:py-6">
                            <h3 className="m-0 text-[15px] font-semibold text-primary">
                                {c.label}
                            </h3>
                            <span className="text-[13px] text-muted">
                                {c.count}
                            </span>
                        </div>
                        <div className="group min-w-0 flex-1 overflow-hidden mask-x-from-90% mask-x-to-100% sm:motion-reduce:overflow-x-auto">
                            <div
                                // Phones always auto-slide, even with reduced motion on; larger screens honour it.
                                className={`flex w-max animate-marquee group-hover:[animation-play-state:paused] sm:motion-reduce:animate-none ${
                                    row % 2 ? '[animation-direction:reverse]' : ''
                                }`}
                                style={{ animationDuration: `${items.length * SECONDS_PER_ITEM}s` }}
                            >
                                {[0, 1].map((half) =>
                                    items.map((item, i) => {
                                        const hidden = half > 0 || i >= c.items.length;
                                        return (
                                            <figure
                                                key={`${half}-${i}`}
                                                aria-hidden={hidden || undefined}
                                                className="m-0 flex w-[220px] flex-none flex-col gap-2 pr-4 sm:w-[256px]"
                                            >
                                                <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-parchment">
                                                    {item.image && (
                                                        <Image
                                                            src={item.image}
                                                            alt={hidden ? '' : item.name}
                                                            fill
                                                            sizes="240px"
                                                            className="object-cover"
                                                        />
                                                    )}
                                                </div>
                                                <figcaption className="flex flex-col gap-1 text-center">
                                                    <span className="truncate text-[15px] font-semibold text-ink">
                                                        {item.name}
                                                    </span>
                                                    {item.desc && (
                                                        <span className="text-xs leading-[1.5] break-keep text-muted">
                                                            {item.desc}
                                                        </span>
                                                    )}
                                                </figcaption>
                                            </figure>
                                        );
                                    }),
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
