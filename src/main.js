import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Increment from "./Increment.js";
import Decrement from "./Decrement.js";

function App() {
    
    const [count, setcount] = useState(0);

    return(
        <>
        {/* <h1>Hello Ui: {count}</h1> */}
        <h1>Hekko</h1>
        {/* <Increment counts={count} setcounts={setcount}/> */}
        <Increment counts={count} setcounts={setcount}></Increment>
        <Decrement counts={count} setcounts={setcount}></Decrement>
        </>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);