import React, { useState } from "react";
import tableData from "./json/mock.json";
import "./App.css";

function App() {
  const [filterTableData, setFilterTableData] =
    useState<typeof tableData>(tableData);
  const handleSortByDate = () => {
    setFilterTableData((prev) =>
      [...prev]?.sort((a, b) => {
        const dateDiff =
          new Date(b?.date).getTime() - new Date(a?.date).getTime();
        if (dateDiff > 0) {
          return 1;
        } else if (dateDiff < 0) {
          return -1;
        } else {
          const viewDiff = b?.views - a?.views;
          if (viewDiff > 0) return 1;
          else if (viewDiff < 0) return -1;
          else return 0;
        }
      })
    );
  };

  const handleSortByViews = () => {
    setFilterTableData((prev) =>
      [...prev]?.sort((a, b) => {
        const viewDiff = b?.views - a?.views;
        if (viewDiff > 0) {
          return 1;
        } else if (viewDiff < 0) {
          return -1;
        } else {
          const dateDiff =
            new Date(b?.date).getTime() - new Date(a?.date).getTime();
          if (dateDiff > 0) return 1;
          else if (dateDiff < 0) return -1;
          else return 0;
        }
      })
    );
  };

  return (
    <div>
      <h1>Date and Views Table</h1>
      <button onClick={handleSortByDate}>Sort by Date</button>
      <button onClick={handleSortByViews}>Sort by Views</button>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Views</th>
            <th>Article</th>
          </tr>
        </thead>
        <tbody>
          {filterTableData?.map((_ele, index) => (
            <tr key={`${_ele?.date}-${index}`}>
              <td>{_ele?.date}</td>
              <td>{_ele?.views}</td>
              <td>{_ele?.article}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
