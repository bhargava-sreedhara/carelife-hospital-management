
import axios from 'axios';

const BASE_API_URL = "http://localhost:9002";
const apiUrl = BASE_API_URL + "/login";

export const checkLogin = async (loginData) =>{
    try
    {
        const response = await axios.post( apiUrl,loginData );
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}