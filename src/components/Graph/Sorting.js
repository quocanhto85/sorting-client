import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "react-dates/initialize";
import "react-dates/lib/css/_datepicker.css";
import { DateRangePicker } from "react-dates";
import { START_DATE, END_DATE } from "react-dates/constants";
import moment from "moment";
import dateFormat from "dateformat";
import axios from "axios";
import lodash from "lodash";
import DataTable from "../Table/TableData";
import DataChart from "./DataChart";
import "../../Sort.css";

import {
  Button,
  Form,
  FormGroup,
  Input,
  Container,
  Row,
  Col,
} from "reactstrap";

class Sorting extends Component {
  constructor(props) {
    super(props);
    this.state = {
      startDate: moment().subtract(2, "month"),
      endDate: moment(),
      focusedInput: null,
      docs: [],
      name: "Tất Cả",
      hidden: false,
      sort: [],
      chartData: {
        labels: [],
        datasets: [
          {
            label: "",
            data: [],
            borderColor: "",
          },
        ],
      },
    };

    this.handleSort = this.handleSort.bind(this);
    this.chart = this.chart.bind(this);
  }

  onDatesChange = ({ startDate, endDate }) =>
    this.setState({ startDate, endDate });

  onFocusChange = (focusedInput) => this.setState({ focusedInput });

  isOutsideRange = () => {
    return null;
  };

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

  componentDidMount() {
    axios.get("http://localhost:8000/getDataSort").then((info) => {
      const docs = Object.keys(lodash.groupBy(info.data, "name"));
      this.setState({ docs });
    });
  }

  onChangeName = (e) => {
    this.setState({ name: e.target.value });
  };

  handleSort(e) {
    e.preventDefault();
    var start = new Date(this.state.startDate._d);
    var end = new Date(this.state.endDate._d);    
    var startDate =
      start.getFullYear() +
      "-" +
      (start.getMonth() + 1) +
      "-" +
      start.getDate();

    var endDate =
      end.getFullYear() + "-" + (end.getMonth() + 1) + "-" + end.getDate();

    const dataSort = {
      startDate: startDate,
      endDate: endDate,
      name: this.state.name,
    };

    axios.post("http://localhost:8000/sort", dataSort).then((response) => {
      var sort = response.data;
      var objSort = [];
      var strSort = "";

      //convert string into Object
      for (var scan = 0; scan < sort.length; scan++) {
        strSort += sort[scan];
        if (sort[scan] === "}") {
          objSort.push(JSON.parse(strSort));
          strSort = "";
        }
      }

      this.setState({ hidden: true, sort: objSort });
    });
  }

  //CHART SECTION

  async chart() {
    let response = await axios.get("http://localhost:8000/getColor");
    var dataColor = response.data;
    var datasets = [];
    var arrInit = this.state.sort;
    var arrDate = [...new Set(arrInit.map(x => x.date))];
    var arrDateFm = [...new Set(arrInit.map(x => x.date.split("T")[0]))];

    console.log(dataColor)
    dataColor.forEach(color => {
      var svName = color["name"]
      var color = color["color"]
      var data = []
      // console.log(svName)
      arrDate.forEach(date => {
        //console.log(date.split("T")[0])
        var cnt = arrInit.findIndex(e => e["name"] == svName && e["date"] == date)
        var count = 0
        if (cnt > 0) {
          count = arrInit[cnt]["count"]
        }
        data.push(count)
      });
      datasets.push({
        label: svName,
        data: data,
        borderColor: color,
        fill: false,
      });
    });

    var chartData = Object.assign({}, chartData);
    chartData.labels = arrDateFm;
    chartData.datasets = datasets;
    this.setState({ chartData });
  }

    
    //Get date info
    // var groupsort = [];
    // var datatest = [];
    // dataSort.map((i) => {
    //   i.map((a) => {
    //     if (groupsort.indexOf(a.name) === -1) {
    //       groupsort.push(a.name);
    //     }
    //   });
    // });

    // dateSort.map((info) => {
    //   info.map((search) => {
    //     if (
    //       groupdate.indexOf(
    //         dateFormat(search.date.substring(0, 10), "dd/mm/yyyy")
    //       ) === -1
    //     ) {
    //       groupdate.push(
    //         dateFormat(search.date.substring(0, 10), "dd/mm/yyyy")
    //       );
    //     }

    //     var service = search.name;
    //     if (services.indexOf(service) < 0) services.push(service);
    //   });
    // });

    // console.log(dataSort);
    // if (dataSort.length == 0 && dateSort.length == 0) {
    //   this.setState({ chartData: {} });
    // } else {
    //   dataSort.sort((a, b) => {
    //     return parseInt(a[0].name.substr(2)) - parseInt(b[0].name.substr(2));
    //   });

    //   dataSort.forEach((element) => {
    //     if (services.indexOf(element.name) === -1) {
    //       services.push(element.name);
    //     }
    //   });


      // groupdate.forEach((date) => {
      //   services.forEach((service) => {
      //     dataSort.map((i) =>
      //       i.find(
      //         (element) =>
      //           element.date.indexOf(date) >= 0 && element.name === service
      //       )
      //     );

      //     if (dataSort === null || dataSort === undefined) {
      //       dataSort = {
      //         _id: "123",
      //         date: date + "T00:00:00.000Z",
      //         count: 0,
      //         name: service,
      //       };
      //     }
      //     // console.log(dataSort);
      //   });
      // });


      // dataSort.map((info) => {
      //   var groups = {};
      //   //group together the count number with the same name
      //   for (var i = 0; i < info.length; i++) {
      //     var groupname = info[i].name;
      //     if (services.indexOf(groupname) === -1) {
      //       services.push(groupname);
      //     }

      //     // console.log(services);
      //     if (!groups[groupname]) {
      //       groups[groupname] = [];
      //     }

      //     groups[groupname].push(info[i].count);
      //   }

      //   //get color
      //   var colorChart = dataColor.map((dataColor) => dataColor);
      //   var borderColor = "";
      //   for (var groupname in groups) {
      //     //set color for the line chart
      //     for (var i = 0; i < colorChart.length; i++) {
      //       if (colorChart[i].name === groupname) {
      //         borderColor = colorChart[i].color;
      //         i = colorChart.length;
      //         // break;
      //       }
      //     }
      //     // console.log("groupname")
      //     // console.log(groupname)
      //     // console.log(datasets)
      //     datasets.push({
      //       label: groupname,
      //       data: groups[groupname],
      //       borderColor: borderColor,
      //       fill: false,
      //     });
      //   }
      //   var chartData = Object.assign({}, chartData);
      //   chartData.labels = groupdate;
      //   chartData.datasets = datasets;

      //   this.setState({ chartData });
      // });
    //}
  //}

  render() {
    // console.log(this.state.chartData);
    const { startDate, endDate, focusedInput } = this.state;
    return (
      <div className="Sort">
        <h5>Chọn Dịch Vụ: </h5>
        <Container>
          <Row>
            <Col md={{ size: 2, offset: 5 }}>
              <Form>
                <FormGroup>
                  <Input
                    type="select"
                    name="select"
                    id="Select"
                    onChange={this.onChangeName}
                  >
                    <option defaultValue={this.state.name}>Tất Cả</option>
                    {this.state.docs.map((data, i) => (
                      <option key={i}>{data}</option>
                    ))}
                  </Input>
                </FormGroup>
              </Form>
            </Col>
          </Row>
        </Container>
        <h5>Chọn Thời Gian: </h5>
        <div style={{ marginLeft: "40px" }}>
          <DateRangePicker
            displayFormat="DD/MM/YYYY"
            startDate={startDate}
            startDateId={START_DATE}
            endDate={endDate}
            endDateId={END_DATE}
            onDatesChange={this.onDatesChange}
            focusedInput={focusedInput}
            onFocusChange={this.onFocusChange}
            daySize={50}
            noBorder={true}
            isOutsideRange={this.isOutsideRange}
            orientation="vertical"
            verticalHeight={500}
            renderMonthElement={this.renderMonthElement}
          />
        </div>
        <Button
          color="dark"
          style={{ marginTop: "30px" }}
          onClick={(e) => {
            this.handleSort(e);

            setTimeout(() => {
              this.chart();
            }, 500);
          }}
        >
          Tìm Kiếm
        </Button>

        {this.state.hidden ? <DataTable sort={this.state.sort} /> : null}

        {this.state.hidden ? <DataChart sort={this.state.chartData} /> : null}
      </div>
    );
  }
}

export default Sorting;
