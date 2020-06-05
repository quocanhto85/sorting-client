import React, { Component } from "react";
import Header from "./components/Header";
import Sorting from "./components/Graph/Sorting";
import Login from "./components/Login";
import { Switch, Route } from "react-router-dom";

class App extends Component {
  render() {
    return (
      <div>
        <Header />
        {/* <Login /> */}
        <Sorting />
      </div>
    );
  }
}

export default App;
