document.addEventListener('DOMContentLoaded', () => {
    // Determine which page is currently loaded
    const isIndexPage = document.getElementById('posts-container');
    const isPostPage = document.getElementById('post-content-container');

    if (isIndexPage) {
        // We are on the main page, load all posts
        loadAllPosts();
    } else if (isPostPage) {
        // We are on a single post page, load that specific post
        loadSinglePost();
    }
});

// Fetches all posts from the JSON file
async function fetchPosts() {
    try {
        const response = await fetch('posts.json');
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return await response.json();
    } catch (error) {
        console.error('Failed to fetch posts:', error);
        return []; // Return empty array on error
    }
}

// Renders all post cards on the index.html page
async function loadAllPosts() {
    const postsContainer = document.getElementById('posts-container');
    const posts = await fetchPosts();

    if (posts.length === 0) {
        postsContainer.innerHTML = '<p>No posts available.</p>';
        return;
    }

    // Create and append a card for each post
    posts.forEach(post => {
        const postCard = document.createElement('article');
        postCard.className = 'post-card';
        postCard.innerHTML = `
            <h2>${post.title}</h2>
            <p class="post-meta">By ${post.author} on ${post.date}</p>
            <p>${post.snippet}</p>
            <a href="post.html?id=${post.id}">Read More</a>
        `;
        postsContainer.appendChild(postCard);
    });
}

// Renders a single post on the post.html page
async function loadSinglePost() {
    const postContainer = document.getElementById('post-content-container');
    const posts = await fetchPosts();

    // Get the post ID from the URL query parameter
    const params = new URLSearchParams(window.location.search);
    const postId = parseInt(params.get('id'));

    // Find the post with the matching ID
    const post = posts.find(p => p.id === postId);

    if (post) {
        // Update the page title
        document.title = post.title;

        // Render the full post content
        postContainer.innerHTML = `
            <h1 class="post-title">${post.title}</h1>
            <p class="post-meta">By ${post.author} on ${post.date}</p>
            <div class="post-full-content">
                ${post.content}
            </div>
        `;
    } else {
        postContainer.innerHTML = '<p>Post not found. <a href="index.html">Go back home</a>.</p>';
    }
}