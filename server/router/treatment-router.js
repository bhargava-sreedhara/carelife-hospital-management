
import express from 'express';
import Treatment from '../model/treatmentModel.js';
import Doctor from '../model/doctorsModel.js';

const treatmentRouting = express.Router();

treatmentRouting.route("/treatment")

.get(async (req,resp)=>{
    try
    {
        const entitiesList = await Treatment.find();
        if( entitiesList.length > 0 )
        {
            resp.send( {message: "Treatments List.",entitiesList} );
        }
        else
        {
            resp.send( {message: "No Treatments found.",entitiesList} );
        }
    }
    catch(err)
    {
        throw err;
    }
})

treatmentRouting.route("/treatment/:tid/:withDoctors")

.get(async (req,resp)=>{
    try
    {
        const { tid } = req.params;
        const entityFetched = await Treatment.findOne( {"_id":tid} );
        if( ! entityFetched )
        {
            resp.send( {message: "Treatment not found.",entityNotFound: true} );
        }
        else
        {
            const doctorsList= await Doctor.find( {"tid": tid} );
            resp.send( {message: "Treatment fetch successful.",entityFetched,doctorsList} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching treatment with doctors.",cause: err.message} );
    }
})

export default treatmentRouting;