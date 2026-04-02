import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import Contact from "./Contact";
import About from "./About";
import Navbar from "./Navbar";
import LoginPage from "./LoginPage";
import Unknown from "./Unknown";
 
function RoutersComponent(){
    return (
        <>
            <Navbar/>
            <Routes>
                <Route path="/" element={<LoginPage/>}/>
                <Route path="/home" element={<Home/>}/>
                <Route path="/contact" element={<Contact/>}/>
                <Route path="/about" element={<About/>}/>
                <Route path="*" element={<Unknown/>}/>
            </Routes>
        </>
    );
}
export default RoutersComponent;