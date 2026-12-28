
import axios from 'axios';

import { BASE_API_URL } from "../config/api-client";

const apiUrl = BASE_API_URL + "/blogCRUD";

export const getBlog = async (blog_id) => {
    try
    {
        const response = await axios.get(apiUrl+`/${blog_id}`);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}

export const blogSave = async (entityData) => {
    try
    {

        const response = await axios.post(apiUrl+'/upload',entityData);
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}

export const blogUpdate = async ( blog_id,blogData )=>
{
    try
    {
        const response = await axios.put(apiUrl+`/${blog_id}`,blogData );
        return response.data;
    }
    catch(error)
    {
        throw error;
    }
}

export const getBlogsList = async()=>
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

export const deleteBlog = async (id) =>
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