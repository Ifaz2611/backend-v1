// backend/server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, '../public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ DB Error:', err));

// Routes
const postRoutes = require('./routes/posts'); // ✅ Correct path: ./routes/posts
app.use('/api/posts', postRoutes);

// Homepage - list posts
app.get('/', async (req, res) => {
  try {
    const Post = require('../models/Post');
    const posts = await Post.find().limit(10);
    if (posts.length === 0) {
      return res.send(`
        <h1>📝 My Blog</h1>
        <p><strong>No posts yet.</strong></p>
        <p>Let's create one:</p>
        <button onclick="createPost()">Create Sample Post</button>
        <script>
          async function createPost() {
            const res = await fetch('/api/posts', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                title: 'Hello from Your Blog!',
                content: 'This is your first post.\\nGreat job getting the server running!',
                author: 'Admin'
              })
            });
            if (res.ok) alert('Post created! Refreshing...');
            location.reload();
          }
        </script>
      `);
    }
    let postList = posts.map(p => `<li><a href="/post/${p._id}">${p.title}</a></li>`).join('');
    res.send(`
      <h1>📝 My Blog</h1>
      <p>Welcome! Here are the latest posts:</p>
      <ul>${postList}</ul>
      <p><a href="/api/posts">👉 View API</a></p>
    `);
  } catch (err) {
    console.error('❌ Error loading posts:', err.message);
    res.status(500).send('Error: ' + err.message);
  }
});

// Render post page (SSR)
app.get('/post/:id', async (req, res) => {
  try {
    const Post = require('../models/Post');
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).send('Post not found');
    res.render('post-layout', { post });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});