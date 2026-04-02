import { useEffect, useState } from "react";

function TimerComponent(){
    const [seconds, setSeconds] = useState(0);
    const [count, setCount] = useState(0);

    useEffect(()=>{
        console.log("Component mounted.");

        return ()=>{console.log("component unmounted");}
    },[]);

    useEffect(()=>{
        console.log("⏱ Timer Started.")
        const timer = setInterval(()=>{
            setSeconds((prev)=>prev+1);
            console.log(`Seconds: ${seconds}`)
        }, 1000);

        //cleanup function  to avoid memory leak
        return ()=>{
            clearInterval(timer);
            console.log("🔴 Timer stopped.")
        }
    },[count]);

    return (<>
        <h1>Timer: {seconds}s</h1>
        <h2>Counter: {count}</h2>
        <button onClick={()=>setCount(prev=>prev+1)}>Increase Count</button>
    </>);
}

export default TimerComponent;