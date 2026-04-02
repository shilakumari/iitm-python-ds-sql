import React, { createContext, useContext, useState } from "react";

const UserContext = createContext();//step 1: create context

function ContextApiDemo(){
    const [user, setUser] = useState("Tommy");

    return (
        //step 2: provide context
        <UserContext.Provider value={user}>
            <Parent/>
        </UserContext.Provider>
    );
}

function Parent(){
    return <Child/>;
}

function Child(){
    return <GrandChild/>;
}

function GrandChild(){
    //step 3: consume context
    const user = useContext(UserContext);
    return <h1>Hello, {user}</h1>;
}

export default ContextApiDemo;