import React from "react";
import GoogleLoginButton from "./Components/GoogleLoginButton";
import "./App.css";

const App = () => {
  return (
    <div className="App">
      <h1>Google Authentication with Firebase</h1>
      <GoogleLoginButton />
    </div>
  );
};

export default App;
