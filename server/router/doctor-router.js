
import express from 'express';
import Doctor from '../model/doctorsModel.js';
import Treatment from '../model/treatmentModel.js';

const doctorRouting = express.Router();

doctorRouting.route("/doctor")

.get(async (req,resp)=>{
    try
    {
        const entitiesList = await Doctor.find();
        if( entitiesList.length > 0 )
        {
            resp.send( {message: "Doctors List.",entitiesList} );
        }
        else
        {
            resp.send( {message: "No Doctors found.",entitiesList} );
        }
    }
    catch(err)
    {
        throw err;
    }
})

.post( async (req,resp)=>{
    try
    {
        const newEntity = new Doctor( req.body );
        const entityCreated = await newEntity.save();
        if( entityCreated._id )
        {
            resp.send( {message: "Doctor created successfully.",entityCreated} );
        }
        else
        {
            resp.send( {message: "Doctor document could not be created properly."} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error saving doctor.",cause: err.message} );
    }
});

doctorRouting.route("/doctor/:did")

.get(async (req,resp)=>{
    try
    {
        const { did } = req.params;
        const entityFetched = await Doctor.findOne( {"_id":did} );
        if( ! entityFetched )
        {
            resp.send( {message: "Doctor not found.",entityNotFound: true} );
        }
        else
        {
            const treatment = await Treatment.findOne( {"_id":entityFetched.tid} );
            resp.send( {message: "Doctor fetch successful.",entityFetched,treatment} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching doctor.",cause: err.message} );
    }
})

.put(async (req,resp)=>{
    try
    {
        const { did } = req.params;
        const putResult = await Doctor.updateOne( {"_id":did},{$set:req.body} );
        if( putResult.modifiedCount > 0 )
        {
            resp.send( {message:"Doctor updated successfully."} );
        }
        else
        {
            if( putResult.matchedCount > 0 )
            {
                resp.send( {message: "No Changes, doctor not updated", putResult, "updated": false} )
            }
            else
            {
                resp.send( {message: "Doctor not found: Not Updated.", putResult} )
            }
        }
    }
    catch(err)
    {
        resp.send( {message: "Error updating doctor.",cause: err.message} );
    }
})

.delete( async (req,resp)=>{
    try
    {
        const { did } = req.params;
        const delResult = await Doctor.deleteOne( {"_id": did} );
        if( delResult.deletedCount > 0 )
        {
            resp.send( {message: "Deleted Doctor Successfully.",deletedSuccess: true} );
        }
    }
    catch
    {
        resp.send( {message: "Error deleting doctor.",cause: err.message} );
    }
});

export default doctorRouting;