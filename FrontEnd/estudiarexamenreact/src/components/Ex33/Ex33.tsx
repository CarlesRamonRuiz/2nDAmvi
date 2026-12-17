import { useActionState} from "react";
import axios from "axios";
import "./ex33.css"
import type {JSX} from "react";
const baseURL = "https://jsonplaceholder.typicode.com/users/";

type user = {
    id:number,
    name:string,
    username:string,
};
type ActionState = {
    success: boolean;
    message?: string;
    post?:user[];
    error?: string;
};
function createProductAction(){
    return axios.get(baseURL)
        .then (function desaPost(response){
            console.log("entra");
            return{
                success: true,
                message:"OK!",
                post:response.data,
            };
        })
        .catch(function mostraError(error){
            console.log(error);
        return {
            success:false,
            error: "Error en connectar amb l'API de post",
        };
    });

}
function Ex33(){
    const [state,setState] = useActionState<ActionState>(createProductAction,{
        success:false,
        post:[],
    });
    function carregarFiles():JSX.Element[] {
        const items : JSX.Element[] = [];
        for (const fila of state.post){
            items.push(<tr key={fila.id}>
                <td>{fila.id}</td>
                <td>{fila.name}</td>
                <td>{fila.username}</td>
            </tr>);
        }
        return items;
    }
    return(

    <>
    <h1>Llista d'usuaris</h1>
        <form action={setState}>
        <button type="submit">Enviar</button>
        </form>
        <table>
            <thead>
                <th>User Id</th>
                <th>Name</th>
                <th>UserName</th>
            </thead>
            {carregarFiles()}
        </table>

    </>
);
}
export default Ex33;