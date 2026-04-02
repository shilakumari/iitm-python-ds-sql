import { useState } from "react";
import TimerComponent from "./TimerComponent";

function ManageTimer(){
    const [show, setShow] = useState(false);

    return (<>
        {show && <TimerComponent/>}
        <button onClick = {(()=>setShow(!show))}>Show Timer Comp</button>
    </>);
}

export default ManageTimer;