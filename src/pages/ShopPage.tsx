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
  common: "from-[#989fa4] to-[#474c54]",
  uncommon: "from-[#61bf00] to-[#024f03]",
  rare: "from-[#00afff] to-[#00458a]",
  epic: "from-[#ce59ff] to-[#4c197b]",
  legendary: "from-[#ff8b19] to-[#8a3c1d]",
  icon: "from-[#5cf2f3] to-[#004c71]",
  marvel: "from-[#ef3537] to-[#5c0a10]",
  dc: "from-[#5475c7] to-[#101c44]",
  dark: "from-[#fb22df] to-[#310a4a]",
  frozen: "from-[#c4dff7] to-[#1d4f7c]",
  lava: "from-[#f39d09] to-[#4f1310]",
  shadow: "from-[#717171] to-[#151515]",
  slurp: "from-[#29f1a3] to-[#0a4a55]",
  starwars: "from-[#3a5aa8] to-[#0a1024]",
  gaminglegends: "from-[#5447d6] to-[#17124a]",
};

const ItemCard = ({ cosmetic, price }: { cosmetic?: Cosmetic; price: number }) => {
  const rarity = rarities[cosmetic?.rarity.value ?? ""] ?? "from-raised to-panel";

  return (
    <div
      className={`relative size-full overflow-hidden rounded-md border border-white/50 bg-radial shadow-lg shadow-black/30 ${rarity}`}
    >
      <AnimatePresence mode="wait">
        {cosmetic && (
          <motion.img
            key={cosmetic.id}
            src={cosmetic.images.featured ?? cosmetic.images.icon ?? undefined}
            alt=""
            className="absolute inset-0 size-full object-cover"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
          />
        )}
      </AnimatePresence>
      <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-2.5 pt-8 pb-2">
        <h3 className="truncate text-sm font-semibold">{cosmetic?.name}</h3>
        <p className="flex items-center gap-1 text-xs font-bold">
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
  rotation: number;
  className: string;
  itemClassName: string;
}

const ItemGrid = ({ entries, slots, rotation, className, itemClassName }: ItemGridProps) => {
  const cosmetics = useCosmetics(entries.map((entry) => entry.itemGrants[0].templateId));

  return (
    <div className={`grid gap-2 ${className}`}>
      {entries.slice(0, slots).map((_, slot) => {
        const index = (slot + rotation * slots) % entries.length;

        return (
          <div key={slot} className={itemClassName}>
            <ItemCard
              cosmetic={cosmetics[index]?.data}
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
      description="Everything in the in-game shop today."
      actions={expiration && <Countdown expiration={expiration} onExpire={refetch} />}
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
              rotation={rotation}
              className="flex-1 grid-cols-2"
              itemClassName="h-full"
            />
          </section>
          <section className="flex flex-1 flex-col gap-1">
            <h2 className="text-lg font-semibold">Daily</h2>
            <ItemGrid
              entries={daily}
              slots={DAILY_SLOTS}
              rotation={rotation}
              className="grid-cols-3"
              itemClassName="aspect-square"
            />
          </section>
        </div>
      )}
    </Page>
  );
};

export default ShopPage;
