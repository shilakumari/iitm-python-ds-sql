import React from "react";

function BoxStyle({children}){
    return (
        <div style={{border:"2px solid red", padding:"10px", margin:"10px"}}>
            {children}
        </div>
    );
}

function Box(){
    return (
        <>
            
            <BoxStyle>
                <h3>This is from React.</h3>
            </BoxStyle>
            <BoxStyle>
                <p>React lets you build UI using reusable components. T
                <br/>This makes your code cleaner, easier to maintain, and faster to build.</p>
            </BoxStyle>
        </>
    );
}

export default Box;