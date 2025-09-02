import { createContext, useContext } from "react"
import GlobalContext from "./Global"


export default function Four(){
    const {count, setcount} = useContext(GlobalContext);

    return(
        <>
        <h1>He Mata ji {count}</h1>
        <button onClick={()=>setcount((prev)=> prev*prev)}>2*count</button>
        </>
    )
}


