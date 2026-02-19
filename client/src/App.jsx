import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router";
import DataTable from "./pages/DataTable";
import { DataProvider } from "./context/DataProvider";

function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<DataTable />}></Route>
        </Routes>
      </BrowserRouter>
    </DataProvider>
  );
}

export default App;
