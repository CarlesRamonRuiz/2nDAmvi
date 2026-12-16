import type {usuari} from "./ex5.ts";
import "./ex5.css"
function Ex5(props:usuari){
    return(
        <>
            <h1>Gestió de Perfils</h1>
        <div>
            <h2>Perfil d'Usuari</h2>
            <p><strong>Nom: </strong>{props.nom}</p>
            <p><strong>Edat: </strong>{props.edat}</p>
        </div>
        </>
    );
}
export default Ex5;