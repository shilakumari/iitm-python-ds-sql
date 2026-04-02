import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
import ProductList from "./ProductList";
import ProductDetails from "./ProductDetails";
import UnknownUrl from "./UnknownUrl";
import Navbar2 from "./Navbar2";

function RoutersComponent2(){
    return (
        <>
            <Navbar2/>
            <Routes>
                <Route path="/" element={<ProductList/>}/>
                <Route path="/product/:id" element={<ProductDetails/>}/>
                <Route path="*" element={<UnknownUrl/>}/>
            </Routes>
        </>
    );
}
export default RoutersComponent2;