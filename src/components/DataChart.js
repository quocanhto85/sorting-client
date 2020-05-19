import React, { Component } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";

class Chart extends Component {
  constructor(props) {
    super(props);
    this.state = {
      chartData: {
        datasets: [
          {
            label: "",
            data: [],
            borderColor: "",
          },
        ],
      },
    };
  }

  componentDidMount() {
    let apiChart = axios.get("http://localhost:8000/getdataChart");
    let apiColor = axios.get("http://localhost:8000/getColor");

    axios.all([apiChart, apiColor]).then(
      axios.spread((...res) => {
        const dataChart = res[0];
        const dataColor = res[1];
        var data = Object.values(dataChart.data);
        var date = Object.values(dataChart.data);
        var datasets = [];
        var groupdate = [];

        date.map((info) => {
          // Get date info
          info.map((search) => {
            if (groupdate.indexOf(search.date) === -1) {
              groupdate.push(search.date);
            }
          });
        });

        data.map((info) => {
          var groups = {};
          for (var i = 0; i < info.length; i++) {
            //group together the count number with the same name
            var groupname = info[i].name;
            if (!groups[groupname]) {
              groups[groupname] = [];
            }
            groups[groupname].push(info[i].count);
          }
          var colorChart = dataColor.data.map((i) => i);
          var borderColor = "";

          for (var groupname in groups) {
            //set color for the line chart
            for (var i = 0; i < colorChart.length; i++) {
              if (colorChart[i].name === groupname) {
                borderColor = colorChart[i].color;
                i = colorChart.length;
              }
            }

            datasets.push({
              label: groupname,
              data: groups[groupname],
              borderColor: borderColor,
              fill: false,
            });
          }
          console.log(groupname);
        });
        var chartData = Object.assign({}, this.state.chartData);
        chartData.labels = groupdate;
        chartData.datasets = datasets;
        this.setState({ chartData });
        // console.log(datasets);
      })
    );
  }

  render() {
    return (
      <div className="chart">
        <Line
          data={this.state.chartData}
          options={{
            title: {
              display: true,
              text: "Sorting Graph",
              fontSize: 25,
            },
            legend: {
              display: true,
              position: "bottom",
            },
            scales: {
              yAxes: [
                {
                  ticks: {
                    beginAtZero: true,
                    min: 0,
                    max: 8000,
                  },
                },
              ],
            },
          }}
        />
      </div>
    );
  }
}

export default Chart;
