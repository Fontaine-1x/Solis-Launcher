import { useEffect, useState } from "react";
import { openUrl } from "@tauri-apps/plugin-opener";
import { AnimatePresence, motion } from "motion/react";
import type { NewsPost } from "@/api/types";
import Button from "@/components/ui/Button";
import Spinner from "@/components/ui/Spinner";
import config from "@/config";
import { useNews } from "@/hooks/queries";
import type { Play } from "@/hooks/usePlay";

const SLIDE_DURATION = 5;
const buttonStyle = "h-8! rounded-lg! px-3!";
const VIDEO = /\.(mp4|webm|mov)(\?|$)/i;

const Background = ({ source }: { source: string }) =>
  VIDEO.test(source) ? (
    <video src={source} autoPlay muted loop playsInline className="size-full object-cover" />
  ) : (
    <img src={source} alt="" className="size-full object-cover" />
  );

const ActionButton = ({ action, play }: { action: NewsPost["action"]; play: Play }) => {
  switch (action) {
    case "play":
      return (
        <Button className={buttonStyle} disabled={play.busy} onClick={play.toggle}>
          {play.busy && <Spinner />}
          {play.running ? "CLOSE" : "PLAY NOW"}
        </Button>
      );
    case "discord":
      return (
        <Button className={buttonStyle} onClick={() => openUrl(config.links.discord)}>
          Join Discord
        </Button>
      );
    case "donate":
      return (
        <Button className={buttonStyle} onClick={() => openUrl(config.links.donate)}>
          Donate
        </Button>
      );
    default:
      return null;
  }
};

const SeasonCard = ({ play }: { play: Play }) => {
  const { data: news = [] } = useNews();
  const [slide, setSlide] = useState(0);
  const posts = news.filter((post) => post.category === "season");
  const post = posts[slide % posts.length];

  useEffect(() => {
    if (posts.length < 2) return;
    const timer = setInterval(() => setSlide((current) => current + 1), SLIDE_DURATION * 1000);
    return () => clearInterval(timer);
  }, [posts.length]);

  return (
    <section className="card relative w-[72%] shrink-0 overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div
          key={post?.id ?? "empty"}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          <Background source={post?.image ?? "/home.png"} />
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-linear-to-b from-panel/65 via-panel/10 to-panel/50" />
      <div className="relative flex h-full flex-col items-start justify-between p-3">
        <div>
          <h2 className="font-inter text-2xl leading-tight font-semibold">
            {post?.title ?? config.name}
          </h2>
          <p className="line-clamp-4 text-sm text-white/80">{post?.description}</p>
        </div>
        <ActionButton action={post ? post.action : "play"} play={play} />
      </div>
      {posts.length > 1 && (
        <motion.div
          key={slide}
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-white"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: SLIDE_DURATION, ease: "linear" }}
        />
      )}
    </section>
  );
};

export default SeasonCard;
