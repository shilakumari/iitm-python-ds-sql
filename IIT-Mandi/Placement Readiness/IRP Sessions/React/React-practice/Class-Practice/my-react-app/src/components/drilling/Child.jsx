import React from "react";

function Child({message}){
    return (
        <>
            <p>I am child comp</p>
            <h4>Got this from parent: {message}</h4>
        </>
    );
}
export default Child;
