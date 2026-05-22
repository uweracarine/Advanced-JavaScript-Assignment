// app.js

import { fetchPosts } from './api.js'; // named import for fetchPosts function
import saveToLocal from './storage.js'; // default import for saveToLocal function

async function initApp() {

    // Fetch all posts
    const posts = await fetchPosts();

    // Get only first 5 posts
    const topFivePosts = posts.slice(0, 5);

    // Display posts in console
    topFivePosts.forEach((post, index) => {
        console.log(`Post ${index + 1}`);
        console.log(`Title: ${post.title}`);
        console.log(`Body: ${post.body}`);
        console.log('-------------------------');
    });

    // Save posts to local storage
    await saveToLocal(topFivePosts);
}

// Run the application
initApp();