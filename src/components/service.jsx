import React from "react";
import Navbar from "./Navbar";

var Service = () => {
    return (
        <div  style={{display:"flex",flexDirection:"column", justifyContent:"space-between"}}>
            <Navbar />
            <h1 style={{ margin: "3rem", textAlign: "center" }}>Services</h1>

            <div style={{ margin: "3rem", textAlign: "center", display: "flex", justifyContent: "center", gap: "2rem" }}>
                <div style={{ background: "white", color: "black", padding: "1rem", borderRadius: "10px" }}>
                    <h1>Web Development</h1>
                </div>
                <div style={{ background: "white", color: "black", padding: "1rem", borderRadius: "10px" }}>
                    <h1>Web Design</h1>
                </div>
                <div style={{ background: "white", color: "black", padding: "1rem", borderRadius: "10px" }}>
                    <h1>Data Analytics</h1>
                </div>
            </div>
        </div>
    )
}
export default Service;