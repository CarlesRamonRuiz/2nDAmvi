import {type ChangeEvent, useMemo, useState} from "react";
import type {JSX} from "react";

function generarNombres(x: number): number[] {
    const llista: number[] = [];
    for (let i = 0; i < x; i++) {
        llista.push(Math.floor(Math.random() * 10000) + 1);
    }
    return llista;
}

function trobarMaxim(llista: number[]): number {
    let max = 0;
    for (const num of llista) {
        if (num > max) {
            max = num;
        }
    }
    return max;
}


function Ex39(){
    const [nVegades, setNVegades] = useState<number>(0);
    const [mida, setMida] = useState<number>(1000);
    const [llista, setLlista] = useState<number[]>(generarNombres(1000));
    const nMax = useMemo(() => trobarMaxim(llista), [llista]);
    function IncrementarComptador(){
        setNVegades(nVegades+1);
    }
    function canviInput(e: ChangeEvent<HTMLInputElement>) {
        setMida(Number(e.target.value));
    }
    function canviMida(){
        setLlista(generarNombres(mida));
        setNVegades(0);
    }
    return(
        <>
            <h1>Exercici: Càlcul Costós</h1>
            <p>Comptador: {nVegades}</p>
            <p>El número màxim de la llista és : {nMax}</p>
            <p>Canvi el número d'elemetns de la llista: <input value={mida} onChange={canviInput}/></p>
            <button onClick={IncrementarComptador}>Incrementar Comptador</button>
            <button onClick={canviMida}>Canvi Mida</button>
        </>

    );
}
export default Ex39;