
import axios from 'axios';

import { BASE_API_URL } from "../config/api-client";

const apiUrl = BASE_API_URL + "/user";

export const getUserByEmail = async (email)=>{
    try
    {
        const response = await axios.get(apiUrl+`/${email}`);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
};

export const userSave = async (userData) => {
    try
    {
        const response = await axios.post(apiUrl,userData);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}

