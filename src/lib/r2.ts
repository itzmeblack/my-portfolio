export const R2_VIDEO_BASE = "https://pub-09210677e2c646699dda46c4e711953f.r2.dev";

const R2_VIDEO_URLS: Record<string, string> = {
  "/videos/othmanl%20reels/Reels/how%20to%20export%20cars.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/othmanl-reels/reels/how-to-export-cars.mp4",
  "/videos/othmanl%20reels/Reels/how%20to%20find%20a%20winning%20product.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/othmanl-reels/reels/how-to-find-a-winning-product.mp4",
  "/videos/othmanl%20reels/Reels/programing%20languages%20learning%20.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/othmanl-reels/reels/programing-languages-learning.mp4",
  "/videos/othmanl%20reels/Reels/difference%20between%20front%20end%20and%20back%20end.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/othmanl-reels/reels/difference-between-front-end-and-back-end.mp4",
  "/videos/seastems/reels-20261014T125650Z-1-001/reels/bilal_s%20story.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/seastems/reels-20261014t125650z-1-001/reels/bilal-s-story.mp4",
  "/videos/seastems/reels-20261014T125650Z-1-001/reels/Lifestyle.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/seastems/reels-20261014t125650z-1-001/reels/lifestyle.mp4",
  "/videos/seastems/reels-20261014T125650Z-1-001/reels/rappers%20in%20morocco.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/seastems/reels-20261014t125650z-1-001/reels/rappers-in-morocco.mp4",
  "/videos/seastems/reels-20261014T125650Z-1-001/reels/school.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/seastems/reels-20261014t125650z-1-001/reels/school.mp4",
  "/videos/volcano%20reels/Li%20bgha%20yzhiha%20f%20merrakch%20%F0%9F%8C%8B%F0%9F%A7%A1Code%20promo%20-%20Chaos%20(discount%20-10%25).mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/volcano-reels/li-bgha-yzhiha-f-merrakch-code-promo-chaos-discount-10.mp4",
  "/videos/volcano%20reels/Rwiiiina%20ratnod%20%F0%9F%8C%8B%20Stream%20W-%20Chaos%20%F0%9F%8C%B6%EF%B8%8F%20Promo%20code%20Chaos%20(discount%20-10%25).%20Recap%20central%20cee.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/volcano-reels/rwiiiina-ratnod-stream-w-chaos-promo-code-chaos-discount-10-recap-central-cee.mp4",
  "/videos/volcano%20reels/Souel%20lmjerreb%20%F0%9F%8C%8B%F0%9F%A7%A1%20@chaos.3.3.3%20Code%20promo%20-%20CHAOS%20(Discount%20-10%25)W%20allah%20yrhem%20lwalidin.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/volcano-reels/souel-lmjerreb-chaos-3-3-3-code-promo-chaos-discount-10-w-allah-yrhem-lwalidin.mp4",
  "/videos/dizzy%20dross.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/dizzy-dross.mp4",
  "/videos/reel%20dada%201.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/reel-dada-1.mp4",
  "/videos/seastems%20podcast.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/seastems-podcast.mp4",
  "/videos/podcast%20trailer.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/podcast-trailer.mp4",
  "/videos/of/Showing%20my%20records.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/of/showing-my-records.mp4",
  "/videos/of/Vitality%20bowls.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/of/vitality-bowls.mp4",
  "/videos/of/Partrick%20Day.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/of/partrick-day.mp4",
  "/videos/of/Q%26a%20with%20skyler.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/of/q-and-a-with-skyler.mp4",
  "/videos/after%20effects/chaos%20intro.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/after-effects/chaos-intro.mp4",
  "/videos/after%20effects/mahamawda%20into.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/after-effects/mahamawda-into.mp4",
  "/videos/after%20effects/seastems%20intro.mp4": "https://pub-09210677e2c646699dda46c4e711953f.r2.dev/videos/after-effects/seastems-intro.mp4",
};

export function videoUrl(url: string | undefined): string | undefined {
  if (!url) return url;
  return R2_VIDEO_URLS[url] ?? url;
}
