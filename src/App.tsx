import { useState, useEffect } from 'react';
import './App.css';

interface Post {
  id: number;
  title: string;
  body: string;
}

function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 1. Fetch Posts from Backend
  const fetchPosts = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('http://127.0.0.1:8000/posts');
      if (!response.ok) throw new Error('Failed to fetch posts');
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError('Backend error: Is your FastAPI server running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPosts(); }, []);

  // 2. Create a Post
  const handleAddPost = async (e: React.FormEvent) => {
    e.preventDefault();
    const newPost = { id: Date.now(), title, body };

    try {
      const response = await fetch('http://127.0.0.1:8000/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newPost)
      });
      if (response.ok) {
        setTitle('');
        setBody('');
        fetchPosts();
      }
    } catch (err) {
      alert("Error adding post");
    }
  };

  // 3. Delete a Post
  const handleDelete = async (id: number) => {
    try {
      await fetch(`http://127.0.0.1:8000/posts/${id}`, { method: 'DELETE' });
      fetchPosts();
    } catch (err) {
      alert("Error deleting post");
    }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Post Management</h1>
      
      <form onSubmit={handleAddPost} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <textarea placeholder="Body" value={body} onChange={(e) => setBody(e.target.value)} required />
        <button type="submit">Create Post</button>
      </form>

      <hr style={{ margin: '20px 0' }} />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div>
        {posts.map(post => (
          <div key={post.id} style={{ border: '1px solid #ddd', padding: '15px', marginBottom: '10px', borderRadius: '8px' }}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <button onClick={() => handleDelete(post.id)} style={{ color: 'red' }}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;