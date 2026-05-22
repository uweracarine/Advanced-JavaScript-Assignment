// api.js

export function fetchPosts() {
    return fetch('https://jsonplaceholder.typicode.com/posts')
        .then((response) => {
            return response.json();
        })
        .then((data) => {
            console.log(data)   
            return data;
        })
        .catch((error) => {
            console.error('Error fetching posts:', error);
            return [];
        });
}