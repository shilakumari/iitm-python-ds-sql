import { useEffect, useState } from "react";

function FetchData(){
    const [data, setData] = useState([]);

    useEffect(()=>{
        async function fetchData() {
            let responses = await fetch("https://jsonplaceholder.typicode.com/posts");
            let result = await responses.json()
            setData(result);
            console.log(result);
        }
        fetchData();
    },[]);

    return (<>
        <h1>Posts</h1>
        {data.slice(0, 5).map((post, index)=>(
            <p key={post.id}>{index+1}. {post.title}</p>
        ))}
    </>);

}

export default FetchData;