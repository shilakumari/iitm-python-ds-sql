import React from "react";

function ButtonTwo({count, setCount}){
    return (<>
        <button onClick={()=>setCount(prev=>prev-1)} disabled={count===0}>Decreament</button>
    </>);
}

export default ButtonTwo;