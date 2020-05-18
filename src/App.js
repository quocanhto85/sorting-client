import React from "react";
import "./App.css";
import { BrowserRouter as Router, Switch, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import DataTable from "./components/DataTable";
import DataChart from "./components/DataChart";

function App() {
  return (
    <div className="App">
      <Header />
      <DataTable />
      <DataChart />
    </div>
  );
}

export default App;
