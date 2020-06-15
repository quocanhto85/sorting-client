import React, { Component } from "react";
import { Link, Redirect, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import {
  Container,
  Card,
  CardBody,
  CardGroup,
  Col,
  Row,
  Form,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  Button,
  ButtonToggle,
} from "reactstrap";

class Login extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      fade: 1,
      isLoggedIn: false,
      username: "quocanh98",
      password: "123456",
    };
  }

  getBold = () => {
    this.setState({
      fade: 0.8,
    });
  };

  getFaded = () => {
    this.setState({
      fade: 1,
    });
  };

  render() {
    return (
      <div className="app flex-row align-items-center">
        <Container
          style={{
            opacity: this.state.fade,
            justifyContent: "center",
            display: "flex",
            marginTop: "100px",
          }}
        >
          <Card
            style={{}}
            className="p-5"
            onMouseEnter={this.getFaded}
            onMouseLeave={this.getBold}
          >
            <CardBody>
              <h1 style={{ textAlign: "center" }}>Đăng Nhập</h1>
              <p className="text-muted" style={{ textAlign: "center" }}>
                Đăng Nhập Vào Tài Khoản Của Bạn
              </p>
              <form name="form">
                <InputGroup className="mb-3">
                  <InputGroupAddon addonType="prepend">
                    <InputGroupText>
                      <i className="fas fa-user" />
                    </InputGroupText>
                  </InputGroupAddon>
                  <Input placeholder="username"></Input>
                </InputGroup>

                <InputGroup className="mb-3">
                  <InputGroupAddon addonType="prepend">
                    <InputGroupText>
                      <i className="fas fa-lock" />
                    </InputGroupText>
                  </InputGroupAddon>
                  <Input placeholder="password" type="password"></Input>
                </InputGroup>
                <div className="text-center">
                  <Link
                    to="/sort"
                    style={{ color: "#FFF" }}
                    underlayColor="#4a4d4f"
                  >
                    <ButtonToggle>Đăng Nhập</ButtonToggle>
                  </Link>
                </div>
              </form>
            </CardBody>
          </Card>
        </Container>
      </div>
    );
  }
}

export default Login;
