import React from 'react';

//to take 3sec to load
//await new Promise(resolve => setTimeout(resolve, 3000));

//Types of data processing
// GET
// POST:
// UPDATE: put patch
// DELETE:

//fetching using function so that can call from anywhere----process-1
const getPosts =async()=>{
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    return res.json();
}

//Process-3 check response
const getPosts3 =async()=>{
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');

    if(!res.ok){
        throw new Error('Failed to fetch posts');
    }
    return res.json();
}
//

//Using try-catch process-2
const getPosts2 =async()=>{

try {
    const getPosts =async()=>{
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        return res.json();
    }
} catch{
    throw new error('failed to fetch posts'); 
}
}
//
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


