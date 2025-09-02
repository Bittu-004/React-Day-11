import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import Second from "./second";
import Four from "./fourth.js";
import GlobalContext from "./Global";

function App() {
    
    const [count, setcount] = useState(0);

    return(
        <>
        {/* <Four></Four> */}
        <GlobalContext.Provider value={{count, setcount}}>  
            {/* {counts:count, setcounts:setcount} We can use this when key or value are different other wise follow above*/}  
        <h1>Hekko</h1>
        <Second/>
        <Four></Four>
        
        </GlobalContext.Provider>
        </>
    )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);