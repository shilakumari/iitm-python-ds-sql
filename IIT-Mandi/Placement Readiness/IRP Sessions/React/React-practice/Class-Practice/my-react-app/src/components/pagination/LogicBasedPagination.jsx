import React, { useEffect, useState } from "react";

function LogicBasedPagination(){
    const [currentPage, setCurrentPage] = useState(1);
    const [posts, setPosts] = useState([]);
    const postsPerPage = 5;

    async function fetchPosts() {
        let response = await fetch(`https://jsonplaceholder.typicode.com/posts`);
        let result = await response.json();
        setPosts(result);
    }

    //It'll triggered when the component is mount
    useEffect(() => {
        fetchPosts();
    },[]); 

    const indexOfLastPost = currentPage * postsPerPage; //1*5 = 5
    const indexOfFirstPost = indexOfLastPost - postsPerPage; //5-5 = 0
    const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);

    const totalPages = Math.ceil(posts.length / postsPerPage);

    return (
        <div>
            <h2>Posts (Page {currentPage})</h2>
            <ul>
                {currentPosts.map(post => (
                    <p key={post.id}>Id: {post.id} <span>Title: {post.title}</span></p>
                ))}
            </ul>
            <button onClick={()=> setCurrentPage(prev => prev - 1)} disabled={currentPage===1}>Prev</button>
            <button onClick={()=> setCurrentPage(prev => prev + 1)} disabled={currentPage===totalPages}>Next</button>
        </div>
    );
}

export default LogicBasedPagination;