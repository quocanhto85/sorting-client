import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-dates/initialize";
import "react-dates/lib/css/_datepicker.css";
import { DateRangePicker } from "react-dates";
import { START_DATE, END_DATE } from "react-dates/constants";
import moment from "moment";
import axios from "axios";
import lodash from "lodash";
import "../Sort.css";

import {
  Button,
  Form,
  FormGroup,
  Label,
  Input,
  Container,
  Row,
  Col,
} from "reactstrap";

class Sorting extends Component {
  constructor(props) {
    super(props);
    this.state = {
      startDate: null,
      endDate: null,
      focusedInput: null,
      docs: [],
      name: "",
    };
  }

  onDatesChange = ({ startDate, endDate }) =>
    this.setState({ startDate, endDate });

  onFocusChange = (focusedInput) => this.setState({ focusedInput });

  renderMonthElement = ({ month, onMonthSelect, onYearSelect }) => {
    let i;
    let years = [];
    for (i = moment().year(); i >= moment().year() - 100; i--) {
      years.push(
        <option value={i} key={`year-${i}`}>
          {i}
        </option>
      );
    }
    return (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div>
          <select
            value={month.month()}
            onChange={(e) => onMonthSelect(month, e.target.value)}
          >
            {moment.months().map((label, value) => (
              <option value={value} key={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <select
            value={month.year()}
            onChange={(e) => onYearSelect(month, e.target.value)}
          >
            {years}
          </select>
        </div>
      </div>
    );
  };

  handleSort = (e) => {
    e.preventDefault();
    console.log(this.state.startDate.date);
    // console.log(this.state.startDate._d);
    // console.log(this.state.endDate._d);
    // console.log(this.state.endDate);
    // console.log(this.state.name);
    const dataSort = {
      startDate: this.state.startDate,
      endDate: this.state.endDate,
      name: this.state.name,
    };

    axios.post("http://localhost:8000/sort", dataSort).then((response) => {
      console.log(response.data);
    });
  };

  componentDidMount() {
    axios.get("http://localhost:8000/getDataSort").then((info) => {
      const docs = Object.keys(lodash.groupBy(info.data, "name"));
      console.log(docs);

      this.setState({ docs });
    });
  }
  onChangeName = (e) => {
    this.setState({ name: e.target.value });

    setTimeout(() => {
      console.log(this.state.name);
    }, 1000);
  };
  render() {
    // console.log(moment.months());
    const { startDate, endDate, focusedInput } = this.state;
    return (
      <div className="Sort">
        <h5>Select Name: </h5>
        <Container>
          <Row>
            <Col sm={{ size: 2, offset: 5 }}>
              <Form>
                <FormGroup>
                  <Input
                    type="select"
                    name="select"
                    id="Select"
                    defaultValue={this.state.value}
                    onChange={this.onChangeName}
                  >
                    <option>All</option>
                    {this.state.docs.map((data, i) => (
                      <option key={i}>{data}</option>
                    ))}
                  </Input>
                </FormGroup>
              </Form>
            </Col>
          </Row>
        </Container>
        <h5>Select Date Range: </h5>
        <div style={{ marginLeft: "40px" }}>
          <DateRangePicker
            startDate={startDate}
            startDateId={START_DATE}
            endDate={endDate}
            endDateId={END_DATE}
            onDatesChange={this.onDatesChange}
            focusedInput={focusedInput}
            onFocusChange={this.onFocusChange}
            daySize={50}
            noBorder={true}
            isOutsideRange={() => null}
            orientation="vertical"
            verticalHeight={500}
            renderMonthElement={this.renderMonthElement}
          />
        </div>
        <Button
          color="dark"
          style={{ marginTop: "30px" }}
          onClick={this.handleSort}
        >
          Sort
        </Button>
      </div>
    );
  }
}

export default Sorting;
