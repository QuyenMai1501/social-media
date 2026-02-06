const BASE = 'http://localhost:3000/api/v1';

export async function getPosts() {
    const res = await fetch(`${BASE}/posts`);
    return res.json();
}

export async function createPost(payload) {
    const res = await fetch(`${BASE}/posts`, {
        method: 'POST',
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload)
    });
    return res.json();
}

export async function createUser(payload) {
    const res = await fetch(`${BASE}/users`, {
        method: 'POST',
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload)
    });
    return res.json();
}

export async function getComments(postId) {
    const res = await fetch(`${BASE}/comments/${postId}`);
    return res.json();
}

export async function createComment(payload) {
    const res = await fetch(`${BASE}/comments`, {
        method: 'POST',
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload)
    });
    return res.json();
}