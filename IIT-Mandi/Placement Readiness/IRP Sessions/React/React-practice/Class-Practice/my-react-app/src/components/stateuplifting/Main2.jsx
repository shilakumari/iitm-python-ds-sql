import React, { useState } from "react";
import Display from "./Display";
import ButtonOne from "./ButtonOne";
import ButtonTwo from "./ButtonTwo";

function Main2(){
    const [count, setCount] = useState(0);
    return (<>
        <Display count = {count}/>
        <ButtonOne setCount = {setCount}/>
        <ButtonTwo count={count} setCount = {setCount} />
    </>);
}
export default Main2;