import "./ex3.css";
import {useState} from "react";
function Ex3(){
    const [flag,setFlag] = useState(false);
    function dins(){
        setFlag(true);
    }
    function fora(){
        setFlag(false);
    }
    return (<div className="capsa" onMouseEnter={dins} onMouseLeave={fora}>{flag && <p>El ratolí ha entrat a la capsa!</p>}</div>);
}
export default Ex3;