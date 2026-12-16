import {productes} from "./ex11.ts";
import {useState} from "react";

function Ex11(){
    const llista : JSX.Element = [];
    const [visible, setVisible] = useState(false);
    function llistat(){
        for (const product of productes){
            const li = <li key={product.id}>{product.nom}, Preu: {product.preu} €</li>
            llista.push(li);
        }
        return llista;
    }

    function mostrarOcultar() {
        if (visible) {
            setVisible(false);
        }else {
            setVisible(true);
        }
    }

    return(
        <>
    <h1>Llista de Productes</h1>
            <div>
                {<ol>{llistat()}</ol>
            </div>
        <button onClick={mostrarOcultar}>Mostrar/Ocultar</button>
        </>
    );
}
export default Ex11;