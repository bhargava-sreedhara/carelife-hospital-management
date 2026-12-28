
import axios from 'axios';

import { BASE_API_URL } from '../config/api-client';

export const BASE_ADMIN_API_URL = BASE_API_URL;

// 1. Create an instance with your base backend URL
const api = axios.create({
    baseURL: BASE_ADMIN_API_URL, // Change to your backend URL
    headers: {
        'Content-Type': 'application/json',
    }
});

// 2. Request Interceptor: Automatically attach the token BEFORE the request leaves
api.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem('token');
        if (token) {
            // Dynamically inject the header your backend middleware expects
            config.headers['x-token'] = token; 
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 3. Response Interceptor: Catch 401 Unauthorized errors globally
api.interceptors.response.use(
    (response) => {
        // If the request succeeds, just return the response data
        return response;
    },
    (error) => {
        // If the backend authVerifyMiddleware rejects the token with a 401 status
        if (error.response && error.response.status === 401) {
            
            // Clear the bad token from storage
            sessionStorage.removeItem('token');

            alert("Your session has expired. Please log in again.");
            
            // Optional: Force redirect the user back to the login page
            window.location.href = '/admin-login'; 
        }
        return Promise.reject(error);
    }
);

export default api;
