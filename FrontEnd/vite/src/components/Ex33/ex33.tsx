import "./ex33.css"
import {useState, useEffect, type JSX} from "react";
import type { User } from "./ex33.ts"

const URL_USERS: string = "https://jsonplaceholder.typicode.com/users/";
function Taula (){
    const [user, setUser] = useState<User[]>([]);
    const [carregar, setCarregar] = useState<boolean>(false);
    useEffect(function demanaFiles() {
        if (!carregar){
            return;
        }
        fetch(URL_USERS).then(function llegeixJson(response){return response.json()})
            .then(function desaFiles(resposta) {
                setUser(resposta);
            });
    }, [carregar]);
    function carregarFiles(): JSX.Element[] {
        const items: JSX.Element[] = [];
        for (const users of user) {
            items.push(<tr key={users.id}>
                <td>{users.id}</td>
                <td> {users.name} </td>
                <td> {users.username} </td>
            </tr>);
        }
        return items;
    }
    function carregarTaula(){
        setCarregar(true);
    }
    return(
        <>

            <h1>Llista d'usuaris</h1>
            <button onClick={carregarTaula}>Carregar usuaris</button>
            <table>
                <thead>
                <tr>
                    <th>userId</th>
                    <th>Name</th>
                    <th>UserName</th>
                </tr>
                </thead>
                <tbody>{carregarFiles()}</tbody>
            </table>
        </>

    );
}
export default Taula;