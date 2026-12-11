import {useActionState, useEffect, useState} from "react";
import type {User} from "../Ex27/ex27.ts";
import axios from "axios";


const URL_USERS: string = "https://jsonplaceholder.typicode.com/users/";
type ActionState = {
    success: boolean;
    message?: string;
    users?: userType[];
};
function Ex34(){
    const [user, setUser] = useActionState<ActionState,User[]>([]);

    function ElegirRandom(){
        const num:number = Math.floor(Math.random()*10)+1
        useEffect(function demanaFiles() {
            axios.get<User[]>(URL_USERS, {params:{id:num}}).then(function desaFiles(resposta) {
                return(
                    success
                );
            });
        }, []);
    }
return(
    <>
        <h1>Exercici 34</h1>
    <button onClick={ElegirRandom}>Enviar</button>
    <p>Id:{user[0].id}, Nom:{user[0].name} i UserName:{user[0].username} </p>
</>
);
}
export default Ex34;