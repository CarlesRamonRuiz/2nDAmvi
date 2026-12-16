import { LlistaAplicacions } from './ex10.ts';

export default Ex10;
function Ex10(){

    const llista: JSX.Element[] = [];
    let numProductes:number=0;
    function llistar(){
        for(const aplicacio of LlistaAplicacions){
            const li = <li key={aplicacio.id}>{aplicacio.nomApp}, Preu: {aplicacio.preu}</li>
            numProductes++;
            llista.push(li);
        }
        console.log(numProductes);
        return llista;
    }
    return(
        <>
        <h1>Llista de Productes</h1>
            <ol> {llistar()} </ol>
            {llista.length ==0 && <p>No hi ha elements</p>}
</>
);
}
