import Third from "./Third"
import GlobalContext from "./Global"
import { useContext } from "react"

export default function Second(){

    const {count, setcount} = useContext(GlobalContext)

    return(
        <>
        <h2>Hello ji {count}</h2>
        <button onClick={()=>setcount(count+5)}>Le daba de +</button>
        <Third></Third>
        </>
    )
}