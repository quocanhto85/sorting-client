import React, { Component } from "react";

const Nav = {
  background: "#333",
  textAlign: "center",
  color: "#ffffff",
  padding: "10px",
};

class Header extends Component {
  render() {
    return (
      <React.Fragment>
        <div style={Nav}>
          <h1>
            <b>Công Cụ Lọc Dữ Liệu</b>
          </h1>
        </div>
      </React.Fragment>
    );
  }
}

export default Header;
