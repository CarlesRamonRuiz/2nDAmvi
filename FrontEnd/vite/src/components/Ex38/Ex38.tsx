import {type RouteObject, useRoutes} from "react-router-dom";
import Ex17 from "../Ex17/ex17.tsx";
import Ex27 from "../Ex27/ex27.tsx";
import Ex33 from "../Ex33/ex33.tsx";
import Menu from "./Menu.tsx";
const routesConfig: RouteObject[] = [
    {
        path: '/',
        element: <Menu />,
        children: [
            {
                index: true,
                element: <Ex17 />
            },
            {
                path: 'Exercici 27',
                element: <Ex27 />
            },
            {
                path: 'Exercici33',
                element: <Ex33 />
            },
        ],
    },
];
function ExempleMenu(){
    const element = useRoutes(routesConfig);
    return element;
}
export default ExempleMenu;