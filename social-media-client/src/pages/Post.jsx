import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPosts, getComments, createComment } from "../services/api";

export default function Post() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [body, setBody] = useState("");

  useEffect(() => {
    const load = async () => {
      const all = await getPosts();
      const list = Array.isArray(all) ? all : all.posts || [];
      setPost(list.find((p) => (p._id || p.id) === id) || null);

      const cm = await getComments(id);
      setComments(Array.isArray(cm) ? cm : cm.comments || []);
    };
    load();
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    if (!body) return;
    await createComment({
      commentText: body,
      postId: id,
      commenterId: "675a1b2c3d4e5f6g7h8i9j0k",
    });
    setBody("");
    const cm = await getComments(id);
    setComments(Array.isArray(cm) ? cm : cm.comments || []);
  };

  return (
    <div style={{ maxWidth: 900, margin: "16px auto" }}>
      {!post ? (
        <p>Post not found</p>
      ) : (
        <>
          <h2>{post.postTitle}</h2>
          <p>{post.postContent}</p>
          <p style={{ color: "#666" }}>
            By {post.authorId?.userFullName || "Anonymous"}
          </p>
        </>
      )}

      <section style={{ marginTop: 20 }}>
        <h3>Comments</h3>
        <form
          onSubmit={submit}
          style={{ display: "grid", gap: 8, marginBottom: 12 }}>
          <textarea
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Write a comment..."
          />
          <button type="submit">Add comment</button>
        </form>

        {comments.length ? (
          comments.map((c) => (
            <div
              key={c._id || Math.random()}
              style={{ borderTop: "1px solid #eee", padding: 8 }}>
              <div style={{ fontSize: 13, color: "#333" }}>{c.commentText}</div>
              <div style={{ fontSize: 12, color: "#666" }}>
                {c.commenterId?.userFullName || "Anonymous"}
              </div>
            </div>
          ))
        ) : (
          <p>No comments yet</p>
        )}
      </section>
    </div>
  );
}
