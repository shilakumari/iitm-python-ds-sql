import { createContext, useContext, useState } from "react";

const UserContext = createContext();//Step1: create context

function GlobalStateManagement(){
    const [user, setUser] = useState("Tommy");

    return (
        //Step2: Provided Context
        <UserContext.Provider value={user}>
            <Parent/>
        </UserContext.Provider>
    );
}

function Parent(){
    return <Child/>
}

function Child(){
    return <GrandChild />
}

function GrandChild(){
    const user = useContext(UserContext);
    return <h1>Hello, {user}</h1>;
}

export default GlobalStateManagement;