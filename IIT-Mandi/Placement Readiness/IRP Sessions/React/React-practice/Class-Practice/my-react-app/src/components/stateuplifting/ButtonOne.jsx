import React from "react";

function ButtonOne({setCount}){
    return (<>
        <button onClick={()=>setCount(prev=>prev+1)}>Increament</button>
    </>);
}

export default ButtonOne;