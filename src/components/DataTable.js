import React, { Component } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { Table } from "react-bootstrap";
class Body extends Component {
  constructor(props) {
    super(props);

    this.state = { docs: [] };
  }

  componentDidMount() {
    axios.get("http://localhost:8000/getDataTable").then((info) => {
      const docs = info.data;
      // console.log(docs);
      this.setState({ docs });
    });
  }

  render() {
    return (
      <div>
        <br />
        <center>
          <h3>Sorting Table</h3>
        </center>
        <br />

        <Table striped bordered hover>
          <thead>
            <tr>
              <th>#</th>
              <th>Date</th>
              <th>Name</th>
              <th>Count</th>
            </tr>
          </thead>
          <tbody>
            {this.state.docs.map((data, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                <td>{data.date}</td>
                <td>{data.name}</td>
                <td>{data.count}</td>
              </tr>
            ))}
          </tbody>
        </Table>
        <br />
      </div>
    );
  }
}

export default Body;
