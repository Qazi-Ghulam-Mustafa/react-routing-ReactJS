import React from "react";
import Navbar from "./Navbar";
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';

const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };
var Signup = () => {
    return (
        <div>
            <Navbar />


            <div
                className="Container"
                style={{
                    display: "flex",
                    flexDirection: "column",
                    width: "300px",
                    margin: "auto",
                    marginTop: "4rem",
                    border: "1px solid white",
                    padding: "2rem",
                    backgroundColor: "white",
                    color: "black",
                    borderRadius: "10px"
                }}
            >
                <h2 style={{ textAlign: "center", margin: "10px 0 20px 0" }}>Sign Up To Account</h2>

                <label style={{ margin: "5px" }} htmlFor="username">Username:</label>
                <input style={{ padding: "5px" }} type="text" id="username" name="username" />

                <label style={{ margin: "5px" }} htmlFor="email">Email:</label>
                <input style={{ padding: "5px" }} type="email" id="email" name="email" />

                <label style={{ margin: "5px" }} htmlFor="password">Password:</label>
                <input style={{ padding: "5px" }} type="password" id="password" name="password" />

                <div style={{ display: "flex", alignItems: "center", marginTop: "1rem" }}>
                    <Checkbox {...label} defaultChecked />
                    <span>I'm not a Robot</span>
                </div>

                <Button style={{ marginTop: "1rem" }} variant="contained">
                    Sign Up
                </Button>
            </div>
        </div>
    )
}
export default Signup;