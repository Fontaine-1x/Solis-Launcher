import { BiChevronRight } from "react-icons/bi";
import { FaNewspaper } from "react-icons/fa6";
import { Link } from "react-router";
import Panel from "@/components/ui/Panel";
import { useNews } from "@/hooks/queries";

const NewsPanel = () => {
  const { data: news = [] } = useNews();
  const posts = news.filter((post) => post.category === "news");

  return (
    <Panel title="News & updates" icon={FaNewspaper} className="flex-1">
      <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto p-2">
        {posts.map((post) => (
          <Link
            key={post.id}
            to={`/news/${post.id}`}
            draggable={false}
            className="flex items-center gap-2.5 rounded-lg border border-white/30 bg-panel/40 p-1.5 transition-colors hover:bg-raised/40"
          >
            <img
              src={post.image ?? "/home.png"}
              alt=""
              className="h-7.5 w-16 rounded-md object-cover"
            />
            <div className="min-w-0 flex-1 leading-tight">
              <div className="flex items-baseline gap-1.5">
                <h3 className="truncate text-sm leading-tight font-semibold">{post.title}</h3>
                <span className="shrink-0 text-[11px] leading-tight text-white/50">
                  by {post.author}
                </span>
              </div>
              <p className="truncate text-xs leading-tight text-white/70">{post.description}</p>
            </div>
            <BiChevronRight className="size-5 text-white/60" />
          </Link>
        ))}
        {posts.length === 0 && (
          <p className="m-auto text-xs text-white/50">There are no news posts yet.</p>
        )}
      </div>
    </Panel>
  );
};

export default NewsPanel;
