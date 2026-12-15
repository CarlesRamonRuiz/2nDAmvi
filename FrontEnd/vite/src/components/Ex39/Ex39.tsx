import {useMemo, useState} from "react";
const llistaElements:number[] = [];
function generarNombres(elements:number){
    llistaElements.pop()
    for (let i:number =0; i<elements;i++){
        llistaElements.push(Math.floor(Math.random()*10000)+1)
    }
}
function Ex39() {
    const [comptador, setComptador] = useState(0);
    const [elements, setElements] = useState(1000);
    const [nMax, setNMax] = useState(0);

    function ExempleUseMemo(){
        generarNombres(elements)
        for (const n:number of llistaElements){
            if (n>nMax){
                setNMax(n);
            }
        }
        setComptador(0)
    }

    function clica1(){
        setComptador(comptador+1)
    }

    function clica2(){
        setElements()
    }
    function canvi(){
        set
    }

    const sum = useMemo(ExempleUseMemo, [elements]);

    return (
        <div>
            <h1>Càlcul Costós</h1>
            <p>Comptador: {comptador}</p>
            <p>El número màxim de la llista és: {nMax}</p>
            <p>Canvi el número d'elements de la llista:<input onChange={canvia}></input></p>
            <button onClick={clica1}>Incrementar Comptador</button>
            <button onClick={clica2}>Canvi de mida</button>
        </div>
    );

}
export default Ex39;


