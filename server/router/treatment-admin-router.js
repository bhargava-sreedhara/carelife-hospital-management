
import express from 'express';
import Treatment from '../model/treatmentModel.js';
import jwtAuthMiddleware from '../middleware/jwtAuthMiddleware.js';

const treatmentAdminRouter = express.Router();

treatmentAdminRouter.use(jwtAuthMiddleware);

treatmentAdminRouter.route("/treatmentCRUD")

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

.post( async (req,resp)=>{
    try
    {
        const newEntity = new Treatment( req.body );
        const entityCreated = await newEntity.save();
        if( entityCreated._id )
        {
            resp.send( {message: "Treatment created successfully.",entityCreated} );
        }
        else
        {
            resp.send( {message: "Treatment document could not be created properly."} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error saving treatment.",cause: err.message} );
    }
});

treatmentAdminRouter.route("/treatmentCRUD/:tid")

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
            resp.send( {message: "Treatment fetch successful.",entityFetched} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching treatment.",cause: err.message} );
    }
})

.put(async (req,resp)=>{
    try
    {
        const { tid } = req.params;
        const putResult = await Treatment.updateOne( {"_id":tid},{$set:req.body} );
        if( putResult.modifiedCount > 0 )
        {
            resp.send( {message:"Treatment updated successfully."} );
        }
        else
        {
            if( putResult.matchedCount > 0 )
            {
                resp.send( {message: "No Changes, treatment not updated", putResult, "updated": false} )
            }
            else
            {
                resp.send( {message: "Treatment not found: Not Updated.", putResult} )
            }
        }
    }
    catch(err)
    {
        resp.send( {message: "Error updating treatment.",cause: err.message} );
    }
})

.delete( async (req,resp)=>{
    try
    {
        const { tid } = req.params;
        const delResult = await Treatment.deleteOne( {"_id": tid} );
        if( delResult.deletedCount > 0 )
        {
            resp.send( {message: "Deleted Treatment Successfully.",deletedSuccess: true} );
        }
    }
    catch
    {
        resp.send( {message: "Error deleting treatment.",cause: err.message} );
    }
});

export default treatmentAdminRouter;
