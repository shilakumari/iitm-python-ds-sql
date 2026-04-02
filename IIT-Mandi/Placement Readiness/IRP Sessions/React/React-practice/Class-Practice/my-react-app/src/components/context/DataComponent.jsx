import { useContext } from "react";
import { DataContext } from "./DataProvider";


function DataComponent(){
    //step 3: consumer
    const {state, fetchData} = useContext(DataContext);
    console.log(state);

    return (
        <>
            <button onClick={fetchData}>Fetch Data</button>
            {state.loading && <p>Loading...</p>}
            {state.error && <p>Error..{state.error}</p>}
            {state.data && state.data.slice(0, 5).map(post => <p key={post.id}>{post.title}</p>)}
        </>
    );
}

export default DataComponent;