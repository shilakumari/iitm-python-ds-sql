import React, { useEffect, useState } from "react";

function QueryBasedPagination(){
    const [page, setPage] = useState(1);
    const [posts, setPosts] = useState([]);

    async function fetchPosts() {
        let response = await fetch(`https://jsonplaceholder.typicode.com/posts?_page=${page}`);
        let result = await response.json();
        setPosts(result);
    }

    //It'll triggered when the component is mount
    useEffect(() => {
        fetchPosts();
    }, [page]); //Whenever the page-no changes, the useEffect triggered

    return (
        <div>
            <h2>Posts (Page {page})</h2>
            <ul>
                {posts.map(post => (
                    <p key={post.id}>Id: {post.id} <span>Title: {post.title}</span></p>
                ))}
            </ul>
            <button onClick={()=> setPage(prev => prev - 1)} disabled={page===1}>Prev</button>
            <button onClick={()=> setPage(prev => prev + 1)}>Next</button>
        </div>
    );
}

export default QueryBasedPagination;