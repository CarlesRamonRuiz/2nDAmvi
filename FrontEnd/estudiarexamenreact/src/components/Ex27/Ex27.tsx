import {JSX, useEffect, useState} from "react";
import axios from "axios";
import "./ex27.css"

const baseURL = "https://jsonplaceholder.typicode.com/users/";
type user = {
    id:number,
    name:string,
    username:string,
};
function Ex27(){
    const [post,setPost] = useState<user[]>([])
    useEffect(function connecta() {
        axios.get(baseURL)
            .then (function desaPost(response){
                setPost(response.data);
            })
            .catch(function mostraError(error){console.log(error)});
    },[]);
    if (!post) return null;
    function carregarFiles():JSX.Element[] {
        const items : JSX.Element[] = [];
        for (const fila of post){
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
export default Ex27;