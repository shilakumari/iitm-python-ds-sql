import { Link } from "react-router-dom";

function Navbar2(){
    return (
        <nav >
            <Link to="/" style={{color:"red", margin:"10px"}}>Products</Link>
            <Link to="/contact" style={{color:"orange", margin:"10px"}}>Contact</Link>
            <Link to="/about" style={{color:"green", margin:"10px"}}>About</Link>
        </nav>
    );
}
export default Navbar2;