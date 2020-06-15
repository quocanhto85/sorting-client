import React, { Component } from "react";
import { Nav, NavItem, NavLink } from "reactstrap";

class PaginationData extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    const pageNumbers = [];
    const { dataPerPage, totalData, paginate } = this.props;
    for (var i = 1; i <= Math.ceil(totalData / dataPerPage); i++) {
      pageNumbers.push(i);
    }

    const alignNav = {
      display: "flex",
      justifyContent: "center",
    };

    function renderPages() {
      pageNumbers.map((number) => (
        <li key={number} className="page-item">
          <NavLink
            onClick={() => paginate(number)}
            className="page-link"
            href="#"
            active
          >
            {number}
          </NavLink>
        </li>
      ));
    }

    return (
      <Nav style={alignNav}>
        <NavItem className="pagination">
          {/* {pageNumbers.map((number) => (
            <li key={number} className="page-item">
              <NavLink
                onClick={() => paginate(number)}
                className="page-link"
                href="#"
                active
              >
                {number}
              </NavLink>
            </li>
          ))} */}
          {renderPages()}
        </NavItem>
      </Nav>
    );
  }
}
// const PaginationData = ({ dataPerPage, totalData, paginate }) => {
//   const pageNumbers = [];

//   for (var i = 1; i <= Math.ceil(totalData / dataPerPage); i++) {
//     pageNumbers.push(i);
//   }

//   const alignNav = {
//     display: "flex",
//     justifyContent: "center",
//   };

//   return (
//     <Nav style={alignNav}>
//       <NavItem className="pagination">
//         {pageNumbers.map((number) => (
//           <li key={number} className="page-item">
//             <NavLink
//               onClick={() => paginate(number)}
//               className="page-link"
//               href="#"
//               active
//             >
//               {number}
//             </NavLink>
//           </li>
//         ))}
//       </NavItem>
//     </Nav>
//   );
// };

export default PaginationData;
