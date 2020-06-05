import React from "react";
import { Nav, NavItem, NavLink } from "reactstrap";

const PaginationData = ({ dataPerPage, totalData, paginate }) => {
  const pageNumbers = [];

  for (var i = 1; i <= Math.ceil(totalData / dataPerPage); i++) {
    pageNumbers.push(i);
  }

  const alignNav = {
    display: "flex",
    justifyContent: "center",
  };
  return (
    <Nav style={alignNav}>
      <NavItem className="pagination">
        {pageNumbers.map((number) => (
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
        ))}
      </NavItem>
    </Nav>
  );
};

export default PaginationData;
