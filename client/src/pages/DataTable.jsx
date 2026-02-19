import { useEffect, useContext } from "react";
import { DataContext } from "../context/DataProvider";
import Filters from "../components/Filters";

const DataTable = () => {
  const { data, setData } = useContext(DataContext);
  const tableColumns = [
    "eventid",
    "iyear",
    "country_txt",
    "city",
    "attacktype1_txt",
    "motive",
  ];
  const fetchData = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/data", {
        method: "GET",
      });

      const { data } = await response.json();
      setData(data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div>
      <Filters />
      <table>
        <tbody>
          <tr>
            <th>Event ID</th>
            <th>Year</th>
            <th>Country</th>
            <th>City</th>
            <th>Attack Type</th>
            <th>Motive</th>
          </tr>
          {data.map((a, index) => {
            return (
              <tr key={index}>
                {Object.entries(a).map(([key, value]) => {
                  if (tableColumns.includes(key)) {
                    return <td key={value}>{value}</td>;
                  }
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
