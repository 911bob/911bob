/**
 * Fetches posts from the JSONPlaceholder API and displays them on the page.
 * JSONPlaceholder is a free public REST API that returns JSON data.
 */
const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=5';

async function fetchPosts() {
  const statusEl = document.getElementById('status');
  const resultsEl = document.getElementById('results');

  statusEl.textContent = 'Loading…';
  resultsEl.innerHTML = '';

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const posts = await response.json();

    statusEl.textContent = `Loaded ${posts.length} posts.`;
    posts.forEach((post) => {
      const div = document.createElement('div');
      div.className = 'post';

      const title = document.createElement('h3');
      title.textContent = post.title;

      const body = document.createElement('p');
      body.textContent = post.body;

      div.appendChild(title);
      div.appendChild(body);
      resultsEl.appendChild(div);
    });
  } catch (err) {
    statusEl.textContent = `Error: ${err.message}`;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('loadBtn').addEventListener('click', fetchPosts);
});
