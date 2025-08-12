import { useContext } from "react";
import { AddressContext, DataContext, Namecontext } from "../App";

function Grandchild(){
    const name=useContext(Namecontext);
    const add=useContext(AddressContext);
    const data=useContext(DataContext);
    return(
        <div>
            <h1>{name}</h1>
            <h1>{add}</h1>
            <h1>{data}</h1>
       
        </div>
    )
}
export default Grandchild;