import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FaClock } from "react-icons/fa";
import type { CatalogEntry, Cosmetic } from "@/api/types";
import Page from "@/components/ui/Page";
import Spinner from "@/components/ui/Spinner";
import { useCosmetics, useStorefront } from "@/hooks/queries";
import { useNow } from "@/hooks/useNow";
import { formatCountdown } from "@/lib/format";

const ROTATION_INTERVAL = 5_000;
const FEATURED_SLOTS = 2;
const DAILY_SLOTS = 6;

const rarities: Record<string, string> = {
  common: "from-[#989fa4] via-[#6b727d] to-[#474c54]",
  uncommon: "from-[#a1fe00] via-[#61bf00] to-[#024f03]",
  rare: "from-[#00afff] via-[#0077c8] to-[#00458a]",
  epic: "from-[#ce59ff] via-[#8b32cc] to-[#4c197b]",
  legendary: "from-[#ff8b19] via-[#d45c10] to-[#8a3c1d]",
  icon: "from-[#5cf2f3] via-[#00b8d4] to-[#004c71]",
  marvel: "from-[#ef3537] via-[#b3161c] to-[#5c0a10]",
  dc: "from-[#5475c7] via-[#28418a] to-[#101c44]",
  dark: "from-[#fb22df] via-[#8b0f9c] to-[#310a4a]",
  frozen: "from-[#c4dff7] via-[#5da2d8] to-[#1d4f7c]",
  lava: "from-[#f39d09] via-[#b93a12] to-[#4f1310]",
  shadow: "from-[#717171] via-[#3a3a3a] to-[#151515]",
  slurp: "from-[#29f1a3] via-[#0f9c8a] to-[#0a4a55]",
  starwars: "from-[#3a5aa8] via-[#1c2c5e] to-[#0a1024]",
  gaminglegends: "from-[#5447d6] via-[#342a8c] to-[#17124a]",
};

type ImageKind = keyof Cosmetic["images"];

const ItemCard = ({
  cosmetic,
  image,
  price,
}: {
  cosmetic?: Cosmetic;
  image: ImageKind;
  price: number;
}) => {
  const rarity = rarities[cosmetic?.rarity.value ?? ""] ?? "from-raised via-tile to-panel";

  return (
    <div
      className={`relative size-full overflow-hidden rounded-md border border-white/50 bg-radial shadow-lg shadow-black/30 ${rarity}`}
    >
      <AnimatePresence mode="wait">
        {cosmetic && (
          <motion.img
            key={cosmetic.id}
            src={cosmetic.images[image] ?? cosmetic.images.icon ?? undefined}
            alt=""
            className="absolute inset-0 size-full object-cover"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
          />
        )}
      </AnimatePresence>
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/30 to-transparent px-2.5 pt-8 pb-2">
        <h3 className="truncate text-sm font-semibold">{cosmetic?.name}</h3>
        <p className="flex items-center gap-1 font-inter text-xs font-bold">
          <img src="/vbucks.webp" alt="" className="size-4" />
          {price.toLocaleString()}
        </p>
      </div>
    </div>
  );
};

interface ItemGridProps {
  entries: CatalogEntry[];
  slots: number;
  image: ImageKind;
  rotation: number;
  className: string;
  itemClassName: string;
}

const ItemGrid = ({ entries, slots, image, rotation, className, itemClassName }: ItemGridProps) => {
  const cosmetics = useCosmetics(entries.map((entry) => entry.itemGrants[0].templateId));

  return (
    <div className={`grid gap-2 ${className}`}>
      {entries.slice(0, slots).map((_, slot) => {
        const index = (slot + rotation * slots) % entries.length;

        return (
          <div key={slot} className={itemClassName}>
            <ItemCard
              cosmetic={cosmetics[index]?.data}
              image={image}
              price={entries[index].prices[0]?.finalPrice ?? 0}
            />
          </div>
        );
      })}
    </div>
  );
};

const Countdown = ({ expiration, onExpire }: { expiration: string; onExpire: () => void }) => {
  const remaining = Math.max(0, new Date(expiration).getTime() - useNow());
  const expired = remaining === 0;

  useEffect(() => {
    if (expired) onExpire();
  }, [expired, onExpire]);

  return (
    <p className="flex items-center gap-1.5 rounded-md border border-white/55 bg-white/10 px-2.5 py-0.5 text-sm tabular-nums">
      <FaClock className="size-3" />
      {formatCountdown(remaining)}
    </p>
  );
};

const ShopPage = () => {
  const { data, isLoading, refetch } = useStorefront();
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setRotation((current) => current + 1), ROTATION_INTERVAL);
    return () => clearInterval(timer);
  }, []);

  const entriesOf = (name: string) =>
    data?.storefronts
      .find((storefront) => storefront.name === name)
      ?.catalogEntries.filter((entry) => entry.itemGrants.length > 0) ?? [];

  const featured = entriesOf("BRWeeklyStorefront");
  const daily = entriesOf("BRDailyStorefront");
  const expiration = (featured[0] ?? daily[0])?.prices[0]?.saleExpiration;

  return (
    <Page
      title="Item Shop"
      description="View all cosmetics in the in-game shop through the launcher"
    >
      {isLoading && <Spinner className="m-auto size-8" />}
      {!isLoading && !expiration && (
        <p className="m-auto text-sm text-white/50">The item shop is empty.</p>
      )}
      {expiration && (
        <div className="flex gap-3">
          <section className="flex w-[43%] flex-col gap-1">
            <h2 className="text-lg font-semibold">Featured</h2>
            <ItemGrid
              entries={featured}
              slots={FEATURED_SLOTS}
              image="featured"
              rotation={rotation}
              className="flex-1 grid-cols-2"
              itemClassName="h-full"
            />
          </section>
          <section className="flex flex-1 flex-col gap-1">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Daily</h2>
              <Countdown expiration={expiration} onExpire={refetch} />
            </div>
            <ItemGrid
              entries={daily}
              slots={DAILY_SLOTS}
              image="icon"
              rotation={rotation}
              className="grid-cols-3"
              itemClassName="aspect-square"
            />
          </section>
        </div>
      )}
      <p className="card mt-3 px-4 py-2 text-center text-xs text-white/70">
        These cosmetic items do not grant any competitive advantage.
      </p>
    </Page>
  );
};

export default ShopPage;
