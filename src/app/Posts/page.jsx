import React from 'react';

//to take 3sec to load
await new Promise(resolve => setTimeout(resolve, 3000));

//Types of data processing
// GET
// POST:
// UPDATE: put patch
// DELETE:

const getPosts =async()=>{
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    return res.json();
}

const PostPage =async() => {
    // const res=await fetch('https://jsonplaceholder.typicode.com/posts');
    // const posts = await res.json();

    const posts = await getPosts();

    return (
        <div>
            <h2>Hello Post:{posts.length}</h2>
        </div>
    );
};

export default PostPage;


