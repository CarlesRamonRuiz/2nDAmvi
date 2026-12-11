import {BrowserRouter} from 'react-router-dom';
import MenuConf from "./MenuConf.tsx";
function Menu(){
    return (

        <BrowserRouter>
            <MenuConf />
        </BrowserRouter>
    );
}
export default Menu;