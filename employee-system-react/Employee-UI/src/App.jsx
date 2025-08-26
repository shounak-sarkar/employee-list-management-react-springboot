import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import EmployeeList from './components/EmployeeList';
import AddEmployee from './components/AddEmployee';
import UpdateEmployee from './components/UpdateEmployee';
import AuthService from './services/AuthService';
import Header from './components/Header';
import Footer from './components/Footer';

const PrivateRoute = ({ children }) => {
    const user = AuthService.getCurrentUser();
    return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/employeeList" element={<PrivateRoute><EmployeeList /></PrivateRoute>} />
        <Route path="/addEmployee" element={<PrivateRoute><AddEmployee /></PrivateRoute>} />
        <Route path="/editEmployee/:id" element={<PrivateRoute><UpdateEmployee /></PrivateRoute>} />
        <Route path="*" element={<Navigate to="/employeeList" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;