import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5001/api' });

API.interceptors.request.use((req) => {
    const token = localStorage.getItem('token');
    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

export const authAPI = {
    login: (data) => API.post('/auth/login', data),
    register: (data) => API.post('/auth/register', data),
};

export const departmentAPI = {
    create: (data) => API.post('/departments', data),
};

export const employeeAPI = {
    create: (data) => API.post('/employees', data),
};

export const salaryAPI = {
    getAll: () => API.get('/salaries'),
    create: (data) => API.post('/salaries', data),
    update: (id, data) => API.put(`/salaries/${id}`, data),
    delete: (id) => API.delete(`/salaries/${id}`),
};

export const reportAPI = {
    monthly: (month) => API.get(`/reports/monthly?month=${month}`),
};

export default API;
