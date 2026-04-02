import React from "react";
import Child from "./Child";

function Middle({message}){
    return (
        <>
            <h3>I am middle comp</h3>
            <Child message={message}/>
        </>
    );
}

export default Middle;