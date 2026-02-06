import { useEffect, useState } from "react";
import { getPosts, createPost } from "../services/api";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", author: "" });
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    const data = await getPosts();
    setPosts(Array.isArray(data) ? data : data.posts || []);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.content) return alert("Title + content required");
    await createPost({
      postTitle: form.title,
      postContent: form.content,
      authorId: form.authorId || "675a1b2c3d4e5f6g7h8i9j0k",
    });
    setForm({ title: "", content: "", author: "" });
    load();
  };

  return (
    <div style={{ maxWidth: 900, margin: "16px auto" }}>
      <section style={{ marginBottom: 20 }}>
        <h2>Create post</h2>
        <form onSubmit={submit} style={{ display: "grid", gap: 8 }}>
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <input
            placeholder="Author"
            value={form.author}
            onChange={(e) => setForm({ ...form, author: e.target.value })}
          />
          <textarea
            placeholder="Content"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            rows={4}
          />
          <button type="submit">Post</button>
        </form>
      </section>

      <section>
        <h2>Posts</h2>
        {loading ? (
          <p>Loading...</p>
        ) : posts.length ? (
          posts.map((p) => <PostCard key={p._id || p.id} post={p} />)
        ) : (
          <p>No posts yet</p>
        )}
      </section>
    </div>
  );
}
