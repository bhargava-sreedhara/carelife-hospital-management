
import api from './axiosConfig.js';
import { BASE_ADMIN_API_URL } from './axiosConfig.js';

const apiUrl = BASE_ADMIN_API_URL + "/admin/treatmentCRUD";

export const getTreatment = async (treatment_id) => {
    try
    {
        const response = await api.get(apiUrl+`/${treatment_id}`);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}

export const treatmentSave = async (userData) => {
    try
    {
        const response = await api.post(apiUrl,userData);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}

export const treatmentUpdate = async ( treatment_id,treatmentData )=>
{
    try
    {
        const response = await api.put(apiUrl+`/${treatment_id}`,treatmentData );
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
        const response = await api.get(apiUrl);
        return response.data.entitiesList;
    }
    catch(error)
    {
        throw error;
    }
}

export const deleteTreatment = async (id) =>
{
    try
    {
        const response = await api.delete(apiUrl+`/${id}`);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}
