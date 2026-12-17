import axios from "axios";
import {useActionState} from "react";
import type {JSX} from "react";
import "./ex34.css";

type user = {
    id: number,
    name: string,
    username:string,
}
type ActionState = {
    success: boolean;
    message?: string;
    post?:user[];
    error?: string;
}
const url = "https://jsonplaceholder.typicode.com/users/";

function createAction(){
    return axios.get(url,{params:{id:Math.floor(Math.random()*10)+1}}).then(function desaResposta(response){
        console.log("I'm IN");
        return{
            success: true,
            message: "OK!",
            post:response.data,
        };
    })
        .catch(function tractaError(error):ActionState{
            console.error("Detall error:", error);
            return {
                success:false,
                error:"Error en connecta amb l'API de post"
            };
        });
}

function Ex34(){
    const [state, setState] = useActionState(createAction,
        {
            success:false,
            post: [],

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
export default Ex34;