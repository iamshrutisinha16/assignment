import React, { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import "./styles/auth.css";

function App() {

  // State to toggle between Login and Signup page
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="app-container">
      {isLogin ? <Login /> : <Signup />}

      {/* Toggle button */}
      <p className="toggle-text">
        {isLogin ? "Don't have an account?" : "Already have an account?"}
        <span onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? " Sign Up" : " Login"}
        </span>
      </p>
    </div>
  );
}

export default App;
