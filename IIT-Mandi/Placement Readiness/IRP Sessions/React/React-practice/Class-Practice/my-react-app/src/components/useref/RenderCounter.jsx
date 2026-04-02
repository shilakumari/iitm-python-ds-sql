import React, { useEffect, useState } from "react";
import { useRef } from "react";

function RenderCounter(){
    const [count, setCount] = useState(0);
    const renderCount = useRef(1); //Track component render count
    const prevCount = useRef(0); //Store previous count

    //want this useEffect to run every time when UI is re-render
    useEffect(() => {
        renderCount.current += 1;
        prevCount.current = count;
        console.log("prevCount.current", prevCount.current);
    })
    return (
        <div>
            <h2>Counter: {count}</h2>
            <h3>Previous count: {prevCount.current}</h3>
            <button onClick={() => setCount(prev => prev + 1)}>Increase Count</button>
            <p>Component Re-renderd: {renderCount.current} times</p>
        </div>
    );
}

export default RenderCounter;
//When we click on Increase Count button
//1. Count value will update -- till now rerender is not happened
//2. It will cause a re-render