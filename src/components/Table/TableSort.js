import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import dateFormat from "dateformat";
import { Table } from "react-bootstrap";

const TableSort = ({ dataTable, loading }) => {
  // console.log(this.props.sort);
  if (loading) {
    return <h2>Loading...</h2>;
  } else {
    return (
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>STT</th>
            <th>Ngày</th>
            <th>Dịch Vụ</th>
            <th>Số Lượng</th>
          </tr>
        </thead>
        <tbody>
          {dataTable.map((data, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{dateFormat(data.date.substring(0, 10), "dd/mm/yyyy")}</td>
              <td>{data.name}</td>
              <td>{data.count}</td>
            </tr>
          ))}
          {/* {this.props.sort.map((data, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{dateFormat(data.date.substring(0, 10), "dd/mm/yyyy")}</td>
              <td>{data.name}</td>
              <td>{data.count}</td>
            </tr>
          ))} */}
        </tbody>
      </Table>
    );
  }
};

export default TableSort;
