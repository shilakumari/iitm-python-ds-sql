import { createContext, useState } from "react";

//Context API - CPC
//setp 1: create context
export const DataContext = createContext();

export function DataProvider({children}){
    const [state, setState] = useState({
        loading:false,
        error:null,
        data:null
    });

    //fetch data
    async function fetchData() {
        setState({...state, loading:true});
        try {
            const responses = await fetch("https://jsonplaceholder.typicode.com/posts");
            const results = await responses.json();
            setState({...state, loading:false, data:results});
        } catch (error) {
            setState({...state, loading:false, data:null, error:error.message});
        }
    }


    //step 2: Provider
    return (
        <DataContext.Provider value={{state, fetchData}}>
            {children}
        </DataContext.Provider>
    );
}