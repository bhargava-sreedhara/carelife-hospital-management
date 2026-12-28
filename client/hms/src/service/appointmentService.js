
import axios from 'axios';

import { BASE_API_URL } from "../config/api-client";

const apiUrl = BASE_API_URL + "/appointment";

export const getAppointment = async (appointment_id) => {
    try
    {
        const response = await axios.get(apiUrl+`/${appointment_id}`);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}

export const appointmentSave = async (entityData) => {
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

export const appointmentUpdate = async ( appointment_id,appointmentData )=>
{
    try
    {
        const response = await axios.put(apiUrl+`/${appointment_id}`,appointmentData );
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}

export const getAppointmentsList = async()=>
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

export const deleteAppointment = async (id) =>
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