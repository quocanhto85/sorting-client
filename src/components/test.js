import React from "react";
import moment from "moment";
import { SingleDatePicker, DateRangePicker } from "react-dates";

class Main extends React.Component {
  state = {
    date: moment(),
    focused: true,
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
  render = () => (
    <SingleDatePicker
      date={this.state.date}
      onDateChange={(date) => this.setState({ date })}
      focused={this.state.focused}
      onFocusChange={({ focused }) => this.setState({ focused })}
      renderMonthElement={this.renderMonthElement}
    />
  );
}

export default Main;
