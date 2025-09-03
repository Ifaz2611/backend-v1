document.addEventListener('DOMContentLoaded', () => {
  const related = [
    { id: 1, title: 'Getting Started with Node.js' },
    { id: 2, title: 'CSS Grid vs Flexbox' },
    { id: 3, title: 'Why Learn JavaScript?' }
  ];

  const list = document.getElementById('related-posts');
  if (list) {
    related.forEach(post => {
      const li = document.createElement('li');
      li.innerHTML = `<a href="/post/${post.id}">${post.title}</a>`;
      list.appendChild(li);
    });
  }
});