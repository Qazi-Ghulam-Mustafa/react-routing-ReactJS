import React from "react";
import { Link } from "react-router-dom";
import "./navbar.css"
import Button from '@mui/material/Button';
var Navbar = () => {
    return (
        <>

            <nav>
                <h1 className="heading">My APP</h1>
                <div className="link-container">
                    <Link to={"/"} className="link">Home</Link>
                    <Link to={"/Service"} className="link">Service</Link>
                    <Link to={"/Signin"} className="link"><Button style={{ margin: "1rem" }} variant="contained">Sign in </Button></Link>
                    <Link to={"/Login"} className="link"><Button style={{ margin: "1rem" }} variant="contained">Login </Button> </Link>
                </div>
            </nav>
        </>
    )
}
export default Navbar;