import { BrowserRouter, Routes, Route } from "react-router-dom";
import { EmployeeProvider } from "./context/EmployeeContext";
import Layout from "./components/Layout";
import EmployeeList from "./pages/EmployeeList";
import EmployeeDetail from "./pages/EmployeeDetail";
import EmployeeForm from "./pages/EmployeeForm";
import Statistics from "./pages/Statistics";
import "./App.css";

function App() {
  return (
    <EmployeeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<EmployeeList />} />
            <Route path="add" element={<EmployeeForm />} />
            <Route path="edit/:id" element={<EmployeeForm />} />
            <Route path="employees/:id" element={<EmployeeDetail />} />
            <Route path="thongke" element={<Statistics />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </EmployeeProvider>
  );
}

export default App;