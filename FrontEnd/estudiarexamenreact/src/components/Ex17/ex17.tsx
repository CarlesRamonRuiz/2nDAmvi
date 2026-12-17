import {useRef, useState} from "react";

function Ex17(){
const intervalRef = useRef(0);

const [startTime, setStartTime] = useState(0);
const [now, setNow] = useState(0);

const [data, setData] = useState("");
function actualitzaAra() {
        setNow(Date.now());

}

function mostrarData() {
    setStartTime(Date.now());
    setNow(Date.now());
    setData("La data és: "+new Date(Date.now()).toUTCString()+ " Desapareix en 3s.");
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(actualitzaAra, 100);

}
    let secondsPassed = 0;


    secondsPassed = (now - startTime) / 1000;
    if (secondsPassed>3){
        clearInterval(intervalRef.current);
        setData("");
        setStartTime(0);
        setNow(0);
    }



return(
    <>
        <h1>Exercici de temporitzadors</h1>
        <button onClick={mostrarData}>Mostrar Data en 3s</button>
        <p>{data}</p>
    </>
);
}
export default Ex17;