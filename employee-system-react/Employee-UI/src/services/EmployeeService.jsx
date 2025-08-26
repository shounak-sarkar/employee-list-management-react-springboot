import axios from 'axios';
// Import the AuthService to access the JWT token
import AuthService from './AuthService'; 

// Correct the API URL path from "/api/vi/" to "/api/v1/" if that was a typo
const EMPLOYEE_API_BASE_URL = "http://localhost:8090/api/vi/employees";

// Helper function to get the JWT token and create the authorization header
const getAuthHeader = () => {
    // Retrieve the user object (which includes the token) from local storage
    const user = AuthService.getCurrentUser();

    // If a user is logged in and has a token, return the correct Authorization header.
    // Otherwise, return an empty object.
    if (user && user.token) {
        return { Authorization: 'Bearer ' + user.token };
    } else {
        return {};
    }
};


class EmployeeService {

    // Method to save employee data
    saveEmployee(employee) {
        // Add the headers to the POST request
        console.log(getAuthHeader());
        return axios.post(EMPLOYEE_API_BASE_URL, employee, { headers: getAuthHeader() });
    }

    getEmployee() {
        // Add the headers to the GET request
        return axios.get(EMPLOYEE_API_BASE_URL, { headers: getAuthHeader() });
    }

    deleteEmployee(id) {
        // Add the headers to the DELETE request
        return axios.delete(EMPLOYEE_API_BASE_URL + '/' + id, { headers: getAuthHeader() });
    }

    getEmployeeById(id) {
        // Add the headers to the GET request
        return axios.get(EMPLOYEE_API_BASE_URL + '/' + id, { headers: getAuthHeader() });
    }

    updateEmployee(id, employee) {
        // Add the headers to the PUT request
        return axios.put(EMPLOYEE_API_BASE_URL + '/' + id, employee, { headers: getAuthHeader() });
    }
}

// Export a new instance of the service
export default new EmployeeService();