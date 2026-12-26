
import express from 'express';

import Doctor from '../model/doctorsModel.js';
import Treatment from '../model/treatmentModel.js';
import Appointment from '../model/appointmentModel.js';

const appointmentRouting = express.Router();

appointmentRouting.route("/appointment")

.get(async (req,resp)=>{
    try
    {
        const entitiesList = await Appointment.find();
        if( entitiesList.length > 0 )
        {
            resp.send( {message: "Appointments List.",entitiesList} );
        }
        else
        {
            resp.send( {message: "No Appointments found.",entitiesList} );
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
        const newEntity = new Appointment( req.body );
        const entityCreated = await newEntity.save();
        if( entityCreated._id )
        {
            resp.send( {message: "Appointment created successfully.",entityCreated} );
        }
        else
        {
            resp.send( {message: "Appointment document could not be created properly."} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error saving appointment.",cause: err.message} );
    }
});

appointmentRouting.route("/appointment/:did")

.get(async (req,resp)=>{
    try
    {
        const { did } = req.params;
        const entityFetched = await Appointment.findOne( {"_id":did} );
        if( ! entityFetched )
        {
            resp.send( {message: "Appointment not found.",entityNotFound: true} );
        }
        else
        {
            const treatment = await Treatment.findOne( {"_id":entityFetched.tid} );
            const doctor = await Doctor.findOne( {"_id":entityFetched.did} );
            resp.send( {message: "Appointment fetch successful.",entityFetched,treatment,doctor} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching appointment.",cause: err.message} );
    }
})

.put(async (req,resp)=>{
    try
    {
        const { did } = req.params;
        const putResult = await Appointment.updateOne( {"_id":did},{$set:req.body} );
        if( putResult.modifiedCount > 0 )
        {
            resp.send( {message:"Appointment updated successfully."} );
        }
        else
        {
            if( putResult.matchedCount > 0 )
            {
                resp.send( {message: "No Changes, appointment not updated", putResult, "updated": false} )
            }
            else
            {
                resp.send( {message: "Appointment not found: Not Updated.", putResult} )
            }
        }
    }
    catch(err)
    {
        resp.send( {message: "Error updating appointment.",cause: err.message} );
    }
})

.delete( async (req,resp)=>{
    try
    {
        const { did } = req.params;
        const delResult = await Appointment.deleteOne( {"_id": did} );
        if( delResult.deletedCount > 0 )
        {
            resp.send( {message: "Deleted Appointment Successfully.",deletedSuccess: true} );
        }
    }
    catch
    {
        resp.send( {message: "Error deleting appointment.",cause: err.message} );
    }
});

export default appointmentRouting;