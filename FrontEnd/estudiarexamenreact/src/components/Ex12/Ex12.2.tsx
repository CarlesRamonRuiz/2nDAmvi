import type {numAl} from "./ex12.ts";

function Ex12_2(props:numAl){

    function calcular(){
        props.num(Math.floor(Math.random()*10)+1);
        return props.num;
    }

    return(

        <>
            <button onClick={calcular}>Crea un numero aleatori</button>
        </>

    );

}
export default Ex12_2;