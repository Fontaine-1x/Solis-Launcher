import { openUrl } from "@tauri-apps/plugin-opener";
import { BiChevronLeft } from "react-icons/bi";
import Markdown from "react-markdown";
import { useNavigate, useParams } from "react-router";
import Button from "@/components/ui/Button";
import Page from "@/components/ui/Page";
import { useNews } from "@/hooks/queries";

const NewsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: news = [] } = useNews();
  const post = news.find((entry) => entry.id === id);

  return (
    <Page>
      <Button variant="secondary" className="self-start" onClick={() => navigate("/")}>
        <BiChevronLeft className="size-5" />
        Back
      </Button>
      {post ? (
        <article className="mt-3 flex flex-col gap-3">
          <div className="card relative flex h-44 flex-col justify-end overflow-hidden p-3">
            <img
              src={post.image ?? "/home.png"}
              alt=""
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-panel to-transparent" />
            <h1 className="relative text-2xl font-semibold">{post.title}</h1>
            <p className="relative text-xs text-white/60">by {post.author}</p>
          </div>
          <div className="card flex flex-col gap-2 p-4 text-sm text-white/80 select-text [&_h1]:text-xl [&_h2]:text-lg [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5">
            <Markdown
              components={{
                a: ({ href, children }) => (
                  <button
                    className="font-bold text-tint hover:underline"
                    onClick={() => href && openUrl(href)}
                  >
                    {children}
                  </button>
                ),
              }}
            >
              {post.body ?? post.description}
            </Markdown>
          </div>
        </article>
      ) : (
        <p className="mt-3 text-sm text-white/60">This news post could not be found.</p>
      )}
    </Page>
  );
};

export default NewsPage;
