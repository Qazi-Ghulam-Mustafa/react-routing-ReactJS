import React from "react";
import Navbar from "./Navbar";
import Footer from "./footer";
var Home = () => {
    return (

        <div style={{display:"flex",flexDirection:"column", justifyContent:"space-between"}}>
            <Navbar />
            <div className="home-container" style={{ padding: "2rem", textAlign: "center" }}>

                {/* Hero Section */}
                <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
                    Welcome to Our Website
                </h1>
                <p style={{ fontSize: "1.2rem", marginBottom: "2rem" }}>
                    Create your account, explore features, and enjoy a seamless experience.
                </p>

                <button style={{
                    padding: "10px 20px",
                    fontSize: "1rem",
                    borderRadius: "5px",
                    border: "none",
                    backgroundColor: "red",
                    color: "white",
                    cursor: "pointer"
                }}>
                    Get Started
                </button>

                {/* Features Section */}
                <div style={{ marginTop: "3rem" }}>
                    <h2>Our Features</h2>

                    <div style={{
                        display: "flex",
                        justifyContent: "space-evenly",
                        marginTop: "2rem"
                    }}>

                        <div style={{ borderRadius: "10px", color: "black", background: "white", padding: "20px", }}>
                            <h3 style={{ padding: "5px" }}>Secure</h3>
                            <p>Your data is safe with us.</p>
                        </div>

                        <div style={{ borderRadius: "10px", color: "black", background: "white", padding: "20px", }}>
                            <h3 style={{ padding: "5px" }}>Fast</h3>
                            <p>Experience lightning fast performance.</p>
                        </div>

                        <div style={{ borderRadius: "10px", color: "black", background: "white", padding: "20px", }}>
                            <h3 style={{ padding: "5px" }}>Easy to Use</h3>
                            <p>User-friendly interface for everyone.</p>
                        </div>

                    </div>
                </div>

                {/* About Section */}
                <div style={{ marginTop: "3rem" }}>
                    <h2>About Us</h2>
                    <p>
                        We are a platform that helps users manage their accounts easily.
                        Our goal is to provide a smooth and secure experience.
                    </p>
                </div>
            </div>
            <Footer />
        </div>
    )
}
export default Home;