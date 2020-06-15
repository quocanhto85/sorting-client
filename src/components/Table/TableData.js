import React, { useState, useEffect } from "react";
import TableSort from "./TableSort";
import Pagination from "./PaginationTable";

const Body = (props) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [dataPerPage] = useState(10);
  const res = props.sort;
  console.log(res);
  useEffect(() => {
    const fetchPosts = () => {
      setLoading(true);
      setData(res);
      setLoading(false);
    };
    fetchPosts();
  }, [props.sort]);

  //Get current datas
  const indexOfLastPage = currentPage * dataPerPage;
  const indexOfFirstPage = indexOfLastPage - dataPerPage;
  const currentData = data.slice(indexOfFirstPage, indexOfLastPage);

  //Change Page

  const paginate = (dataNumber) => {
    setCurrentPage(dataNumber);
  };

  return (
    <div>
      <br />
      <h3>Dữ Liệu Tìm Kiếm:</h3>
      <br />
      <TableSort dataTable={currentData} loading={loading} />
      <Pagination
        dataPerPage={dataPerPage}
        totalData={data.length}
        paginate={paginate}
      />
    </div>
  );
};

export default Body;
