import { useState } from "react";

function Increment({counts, setcounts}){

    return(
        <>
        <h1>Showing: {counts}</h1>
        <button onClick={()=>setcounts(counts+1)}>Increment</button>
        </>
    )
}

export default Increment;