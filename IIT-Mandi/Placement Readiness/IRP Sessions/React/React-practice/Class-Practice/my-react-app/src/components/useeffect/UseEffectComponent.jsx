import React, { useEffect, useState } from "react";

function UseEffectComponent(){
    const [season, setSeason] = useState("winter");

    //Mount phase
    useEffect(()=>{
        console.log("🎄Plant has been planted! (component mounted)");

        //unmounting phase (clean-up)
        return()=>{
            console.log("🍂Plant is removed (component unmounted)")
        };
    },[]);

    //Update phase
    useEffect(()=>{
        console.log(`🌳The session changed to ${season} (component updated)`)
    });

    return (<>
        <h1>Current Season: {season}</h1>
        <button onClick={()=>setSeason("summer")}>Change to Summer</button>
        <button onClick={()=>setSeason("winter")}>Change to Winter</button>
    </>);
}
export default UseEffectComponent;