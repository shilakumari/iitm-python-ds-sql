import { Link } from "react-router-dom";

function Navbar(){
    return (
        <nav >
            <Link to="/home" style={{color:"red", margin:"10px"}}>Home</Link>
            <Link to="/contact" style={{color:"orange", margin:"10px"}}>Contact</Link>
            <Link to="/about" style={{color:"green", margin:"10px"}}>About</Link>
        </nav>
    );
}
export default Navbar;