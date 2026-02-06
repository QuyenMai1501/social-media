import { useState } from "react";
import { createUser, getPosts } from "../services/api";
import PostCard from "../components/PostCard";
import { useEffect } from "react";

export default function Profile() {
  const [user, setUser] = useState({ name: "", bio: "", email: "" });
  const [myPosts, setMyPosts] = useState([]);

  const submit = async (e) => {
    e.preventDefault();
    if (!user.name) return alert("Name required");
    await createUser({
      userEmail:
        user.email || `${user.name.toLowerCase().replace(/\s+/g, "")}@test.com`,
      userFullName: user.name,
    });
    alert("User created (for test)");
    loadPosts();
  };

  const loadPosts = async () => {
    const res = await getPosts();
    const list = Array.isArray(res) ? res : res.posts || [];
    setMyPosts(
      list.filter(
        (p) =>
          (p.author || "").toLowerCase() === (user.name || "").toLowerCase(),
      ),
    );
  };

  useEffect(() => {
    if (user.name) loadPosts();
  }, [user.name]);

  return (
    <div style={{ maxWidth: 900, margin: "16px auto" }}>
      <h2>Profile (test)</h2>
      <form
        onSubmit={submit}
        style={{ display: "grid", gap: 8, marginBottom: 16 }}>
        <input
          placeholder="Email"
          value={user.email}
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />
        <input
          placeholder="Full Name"
          value={user.name}
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />
        <button type="submit">Create user</button>
      </form>

      <section>
        <h3>Your posts</h3>
        {myPosts.length ? (
          myPosts.map((p) => <PostCard key={p._id || p.id} post={p} />)
        ) : (
          <p>No posts by you</p>
        )}
      </section>
    </div>
  );
}
