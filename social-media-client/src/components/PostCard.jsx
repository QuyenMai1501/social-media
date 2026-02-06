import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  if (!post) return null;
  const id = post._id || post.id;
  const authorName = post.authorId?.userFullName || "Anonymous";

  return (
    <article
      style={{
        border: "1px solid #ddd",
        padding: 12,
        borderRadius: 6,
        marginBottom: 12,
      }}>
      <h3 style={{ margin: "0 0 8px" }}>{post.postTitle || "Untitled"}</h3>
      <p style={{ margin: "0 0 8px" }}>{post.postContent || ""}</p>
      <div
        style={{
          fontSize: 12,
          color: "#555",
          display: "flex",
          justifyContent: "space-between",
        }}>
        <span>{authorName}</span>
        <Link to={`/posts/${id}`}>View</Link>
      </div>
    </article>
  );
}
