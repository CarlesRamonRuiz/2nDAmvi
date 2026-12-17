import {Link, Outlet } from "react-router-dom";

function Ex38_2(){
    return(

        <div>
            <div>
                <Link to="/">Exercici 11</Link>
                <Link to="/Ex17">Exercici 17</Link>
                <Link to="/Ex34">Exercici 34</Link>
            </div>
            <div>
            <h3>Aplicació</h3>
            <Outlet />
            </div>
        </div>

    );
}
export default Ex38_2;