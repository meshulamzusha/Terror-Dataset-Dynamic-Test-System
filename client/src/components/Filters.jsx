import { useContext } from "react";
import { DataContext } from "../context/DataProvider";

const Filters = () => {
  const { data, setData } = useContext(DataContext);

  const filterData = (filters) => {
    const placeRows = data.filter((r) => {
      return (
        r.city.toLowerCase() === filters.place.toLowerCase() ||
        r.country_txt.toLowerCase() === filters.place.toLowerCase()
      );
    });

    const rows = placeRows.filter((r) => {
      return (
        Number(r.year) > Number(filters.graterThen) &&
        Number(r.year) < Number(filters.lessThen)
      );
    });

    setData(rows);
  };

  const handelSearch = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const formJson = Object.fromEntries(formData.entries());

    filterData(formJson);
  };
  return (
    <div>
      <form onSubmit={handelSearch}>
        <label htmlFor="place">search by country/city</label>
        <input type="text" id="place" name="place" />
        <label htmlFor="lessThen">year ≺</label>
        <input type="text" id="lessThen" name="lessThen" />
        <label htmlFor="graterThen">year ≻</label>
        <input type="text" id="graterThen" name="graterThen" />
        <input type="submit" value={"search"} />
      </form>
    </div>
  );
};

export default Filters;
