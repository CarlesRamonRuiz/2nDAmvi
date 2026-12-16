import {productes} from "./ex9.ts";

function Ex9(){
    const llista : JSX.Element = [];

    function llistat(){
        for (const product of productes){
            const li = <li key={product.id}>{product.nom}, Preu: {product.preu} €</li>
            llista.push(li);
        }
        return llista;
    }

    return(
        <>
    <h1>Llista de Productes</h1>
            <ol>{llistat()}</ol>
        </>
    );
}
export default Ex9;