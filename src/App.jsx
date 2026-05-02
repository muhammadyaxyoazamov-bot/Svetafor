import React, { useState } from "react";
import Green from "./components/Green";
import Yellow from "./components/Yellow";
import "./app.css";
import Red from "./components/Red";

function App() {
    return (
        <div className="wrapper">
            <div className="box">
                <Green />
                <Yellow />
                <Red />
            </div>
            <div className="column"></div>
        </div>
    );
}

export default App;
