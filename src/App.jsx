import { Routes, Route, Router } from "react-router-dom";
import "./app.css";
// import Navbar from "./components/Navbar"
import Home from "./components/home";
import Service from "./components/service"
import Signup from "./components/signup";
import Login from "./components/login";


let App = () => {
  return (
    // <div className="App">
    //   <Navbar />
    // </div>
    <>
    
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/Service" element={<Service />}></Route>
        <Route path="/signin" element={<Signup />}></Route>
        <Route path="/login" element={<Login />}></Route>
        <Route path="*" element={<h1>404 Not Found</h1>}></Route>
      </Routes>
    </>
  )
}

export default App;