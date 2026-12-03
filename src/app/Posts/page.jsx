import React from 'react';


await new Promise(resolve => setTimeout(resolve, 3000));


const PostPage =async() => {
    const res=await fetch('https://jsonplaceholder.typicode.com/posts');
    const posts = await res.json();




    return (
        <div>
            <h2>Hello Post:{posts.length}</h2>
        </div>
    );
};

export default PostPage;