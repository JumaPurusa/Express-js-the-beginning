const output = document.querySelector('#output');
const button = document.querySelector('#get-posts-btn');
const form = document.querySelector('#add-post-form');

// Get and show posts
async function showPosts(){

    try{
        const res = await fetch('/api/posts');
        if(!res.ok)
        throw new Error('Failed to fetch posts')

        const posts = await res.json();
        output.innerHTML = '';

        posts.forEach((post) => {
            const postE1 = document.createElement('div');
            postE1.textContent = post.title;
            output.appendChild(postE1);
        });
    }catch(error){
        console.log('Error fetching posts:', error);
    }
    
}

// Submit new Post
async function addPost(e){

    e.preventDefault();
    const formData = new FormData(this);
    const title = formData.get('title');

    try{

        const res = await fetch('/api/posts', {
            method: 'POST',
            headers: {
                'Content-Type':'application/json',
            },
            body: JSON.stringify({title}),
        });

        if(!res.ok)
            throw new Error('Failed to add a post');

        const newPost = await res.json();
        const postE1 = document.createElement('div');
        postE1.textContent = newPost.title;
        output.appendChild(postE1);
        showPosts();
        
    }catch(error){
        console.log('Error adding post', error);
    }

}

// Event listeners
button.addEventListener('click', showPosts);
form.addEventListener('submit', addPost); 