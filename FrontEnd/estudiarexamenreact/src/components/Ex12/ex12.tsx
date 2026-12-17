import Ex12_2 from "./Ex12.2.tsx";
import {useState} from "react";
import {} from "./Ex12.2.tsx"
function Ex12(){
    const [num, setNum] = useState(0);
    return(
        <>
        <Ex12_2 num={setNum}></Ex12_2>
        {num >=5 ? <p>El nombre {num} és gran</p> : <p>El nombre {num} és petit</p>}
        </>
);
}
export default Ex12;