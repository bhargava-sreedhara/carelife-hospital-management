
import express from 'express';

const dashboardRouter = express.Router();

dashboardRouter.get("/admindashboard",(req,resp)=>{
    try
    {
        resp.send( { message: "Admin." } );
    }
    catch( err )
    {
        resp.send( { message: "Error accessing dashboard." } );
    }
});

export default dashboardRouter;