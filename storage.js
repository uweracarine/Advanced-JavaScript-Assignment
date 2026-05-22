// storage.js

async function saveToLocal(data) {
    try {
        localStorage.setItem('userPosts', JSON.stringify(data));

        console.log('Posts saved successfully!');
    } catch (err) {
        console.error(err);
    }
}

export default saveToLocal;