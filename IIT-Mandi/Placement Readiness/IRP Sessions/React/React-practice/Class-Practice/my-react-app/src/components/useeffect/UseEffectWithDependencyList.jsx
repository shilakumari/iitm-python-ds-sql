import { useEffect, useState } from "react";

function UseEffectWithDependencyList(){
    const [count, setCount] = useState(0);
    const [name, setName] = useState("Ramu kakka");

    useEffect(()=>{
        console.log("Fetch operation triggered");
    }, [name]);
    return (<>
        <h1>Count: {count}</h1>
        <h1>Name: {name}</h1>
        <button onClick={()=> setCount(prev=> prev+1)}>Increase count</button>
        <button onClick={()=>setName("Moti")}>Change name</button>
    </>);
}

export default UseEffectWithDependencyList;