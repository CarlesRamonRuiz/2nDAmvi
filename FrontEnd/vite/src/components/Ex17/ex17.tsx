import { useState, useRef } from "react";

function Ex17(){
    const [segons, setSegons] = useState(0);
    const [text, setText] = useState<string>("");

    const intervalRef = useRef<number | undefined>(undefined)
    function mesU(anterior: number): number {
        return anterior + 1;
    }

    function suma(): void{
        setSegons(mesU);
    }
    function comenca(): void{
        if (intervalRef.current != undefined){
            clearInterval(intervalRef.current);
            setSegons(0)
        }
        setText("La data es:"+new Date().toUTCString())
        intervalRef.current = setInterval(suma, 1000);
    }
    if (segons >= 3) {
        setText("");
        clearInterval(intervalRef.current);
    }
return(
  <>
      <h1>Exercici 17</h1>
      <button onClick={comenca}>Mostra Data en 3s</button>
      <p>{text}</p>
  </>

);
}
export default Ex17;