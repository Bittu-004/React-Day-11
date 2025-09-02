import { useContext } from "react"
import GlobalContext from "./Global"

export default function Third(){

    const {count,setcount} = useContext(GlobalContext)

    return(
        <>
        <h3>I am Printing:{count}</h3>
        <button onClick={()=> setcount(count-5)}>Le click kar -</button>
        </>
    )

}