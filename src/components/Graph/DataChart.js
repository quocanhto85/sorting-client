import React, { Component } from "react";
import { Line } from "react-chartjs-2";

class DataChart extends Component {
  render() {
    return (
      <div className="chart">
        <br />
        <h3>Biểu Đồ Báo Cáo:</h3>
        <Line
          data={this.props.sort}
          options={{
            title: {
              display: true,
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
                    max: this.props.maxCount + 100,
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

export default DataChart;
