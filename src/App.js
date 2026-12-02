import React from "react";
import Navbar from "./components/Navbar";
import LoginForm from "./components/LoginForm";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="login-container">
        <LoginForm />
      </main>

      <Footer />
    </div>
  );
}

export default App;