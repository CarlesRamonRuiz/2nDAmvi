import Ex34 from "../Ex34/Ex34.tsx";
import Ex11 from "../Ex11/ex11.tsx";
import Ex17 from "../Ex17/ex17.tsx";
import Ex38_2 from "./Ex38_2.tsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
function Ex38(){
    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Ex38_2 />}>
                    <Route index element={<Ex11 />} />Exercici 11
                    <Route path="/Ex17" element={<Ex17 />}>Exercici 17</Route>
                    <Route path="/Ex34" element={<Ex34 />}>Exercici 34</Route>
                </Route>
            </Routes>
        </BrowserRouter>

    );
}
export default Ex38;