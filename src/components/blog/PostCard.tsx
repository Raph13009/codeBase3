import { StLink } from "@/components/studio/motion";
import { findCategory, formatDate } from "@/content/blog";
import { postPath, type Post } from "@/content/blog-seo";

type Props = {
  post: Post;
  /** "featured": large horizontal card at the top of the blog. */
  variant?: "card" | "featured";
};

/** Cover image, or a typographic tile when the post has none. */
function Cover({ post }: { post: Post }) {
  const label = findCategory(post.category)?.label ?? "Blog";
  return (
    <div className="bl-cover">
      {post.image ? (
        <img
          src={post.image.src}
          alt={post.image.alt}
          width={post.image.width}
          height={post.image.height}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <span className="bl-ph" aria-hidden="true">
          {label}
        </span>
      )}
    </div>
  );
}

export function PostCard({ post, variant = "card" }: Props) {
  const category = findCategory(post.category);
  const featured = variant === "featured";
  const Title = featured ? "h2" : "h3";
  return (
    <article className={`bl-card ${featured ? "bl-card--featured" : ""}`.trim()}>
      <StLink href={postPath(post.slug)} className="bl-card-link" cursor="Lire">
        <Cover post={post} />
        <div className="bl-card-body">
          <p className="bl-meta">
            <span className="bl-cat">{category?.label}</span>
            {post.status === "draft" ? <span className="bl-draft">Brouillon</span> : null}
          </p>
          <Title className="bl-card-title">{post.title}</Title>
          <p className="bl-card-desc">{post.description}</p>
          <p className="bl-meta bl-meta--foot">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">·</span>
            <span>{post.readingMinutes} min de lecture</span>
          </p>
        </div>
      </StLink>
    </article>
  );
}
