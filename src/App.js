import React from "react";
import { BrowserRouter as Router, Switch, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import DataTable from "./components/DataTable";
import DataChart from "./components/DataChart";
import Sorting from "./components/Sorting";
// import Main from "./components/test";
function App() {
  return (
    <div>
      {/* <Header />
      <Sorting />
      <DataTable />
      <DataChart /> */}
      <Sorting />
      {/* <DataChart /> */}
    </div>
  );
}

export default App;
