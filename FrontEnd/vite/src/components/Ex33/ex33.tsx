import "./ex33.css"
import {useState, useEffect, JSX} from "react";
import type { User } from "./ex33.ts"
import axios from "axios";
const URL_USERS: string = "https://jsonplaceholder.typicode.com/users/";
function Taula (){
    const [user, setUser] = useState<User[]>([]);
    useEffect(function demanaFiles() {
        axios.get<User[]>(URL_USERS).then(function desaFiles(resposta) {
            setUser(resposta.data);
        });
    }, []);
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
    const [state, formAction] = useActionState(increment, 0);
    return(
        <>
            <h1>Llista d'usuaris</h1>
            <button formAction={formAc}>Enviar</button>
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