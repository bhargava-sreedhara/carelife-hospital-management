
import axios from 'axios';

const BASE_API_URL = "http://localhost:9002";

const apiUrl = BASE_API_URL + "/treatment";

export const getTreatmentWithDoctors = async (treatment_id) => {
    try
    {
        const response = await axios.get(apiUrl+`/${treatment_id}/1`);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}

export const getTreatmentsList = async()=>
{
    try
    {
        const response = await axios.get(apiUrl);
        return response.data.entitiesList;
    }
    catch(error)
    {
        throw error;
    }
}
