
import axios from 'axios';

import { BASE_API_URL } from "../config/api-client";

const apiUrl = BASE_API_URL + "/doctor";

export const getDoctor = async (doctor_id) => {
    try
    {
        const response = await axios.get(apiUrl+`/${doctor_id}`);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}

export const doctorSave = async (entityData) => {
    try
    {
        const response = await axios.post(apiUrl,entityData);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}

export const doctorUpdate = async ( doctor_id,doctorData )=>
{
    try
    {
        const response = await axios.put(apiUrl+`/${doctor_id}`,doctorData );
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}

export const getDoctorsList = async()=>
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

export const deleteDoctor = async (id) =>
{
    try
    {
        const response = await axios.delete(apiUrl+`/${id}`);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}