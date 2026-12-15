import {Link, Outlet} from 'react-router-dom';
function MenuConf(){
    return (
        <div>
            <div>
                <Link to="/">Exercici 17</Link>
                <Link to="/Ex27">Exercici 27</Link>
                <Link to="/Ex33">Exercici 33</Link>
            </div>
            <div>
                <h3>Aplicació</h3>
                <Outlet />
            </div>
        </div>
    );
}
export default MenuConf;