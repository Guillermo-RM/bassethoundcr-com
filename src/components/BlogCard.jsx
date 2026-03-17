function BlogCard({ post }) {
  return (
    <article className="blogCard h-100">
      <figure className="blogMedia m-0">
        <img
          src={post.image}
          alt={post.imageAlt || post.subtitle || post.title}
          className="blogImg"
          loading="lazy"
        />
        <span className="blogChip">{post.emoji} Blog</span>
      </figure>

      <div className="blogBody">
        <div className="small muted mb-2">{post.subtitle}</div>
        <h3 className="cardTitle mb-2">{post.title}</h3>
        <p className="mb-0">{post.text}</p>
      </div>
    </article>
  );
}

export default BlogCard;