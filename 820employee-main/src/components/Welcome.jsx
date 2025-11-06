import React from "react";
import { Link } from "react-router-dom";
import Footer from "./Footer";

function Welcome() {
  return (
    <div
      style={{
        textAlign: "center",
        padding: "50px",
        minHeight: "100vh",
        backgroundColor: "#fde3f8ff",
      }}
    >
      <h5>Employee Management System</h5>
      <img
        src="https://www.reactjsindia.com/blog/wp-content/uploads/2023/11/Employee-Management-affilate-page-1536x1038-1.png"
        alt="Employee"
        style={{ width: "1000px", margin: "30px 0" }}
      />
      <div>
        <Link to="/login">
          <button
            style={{
              margin: "10px",
              padding: "10px 20px",
              backgroundColor: "#4CAF50",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Login
          </button>
        </Link>
        <Link to="/register">
          <button
            style={{
              margin: "10px",
              padding: "10px 20px",
              backgroundColor: "#2196F3",
              color: "#fff",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Register
          </button>
        </Link>
      </div>
      <Footer/>
    </div>
   
  );
}

export default Welcome

