
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import './config/dbconfig.js';
import 'dotenv/config';
import userRouter from './router/user-router.js';
import loginRouter from './router/login-router.js';
import treatmentRouting from './router/treatment-router.js';
import doctorRouting from './router/doctor-router.js';
import appointmentRouting from './router/appointment-router.js';
import trearmentAdminRouter from './router/treatment-admin-router.js';
import blogAdminRouter from './router/blog-admin-router.js';
import jwtAuthMiddleware from './middleware/jwtAuthMiddleware.js';

const surgyServer = express();

surgyServer.use(cors());
surgyServer.use( express.json() );
surgyServer.use( express.static("public") );

surgyServer.use("/",userRouter);
surgyServer.use("/",loginRouter);
surgyServer.use("/",treatmentRouting);
surgyServer.use("/admin",jwtAuthMiddleware,trearmentAdminRouter);
surgyServer.use("/",blogAdminRouter);
surgyServer.use("/",doctorRouting)
surgyServer.use("/",appointmentRouting);

mongoose.connection.once('open',()=>{
    console.log("Connected to MongoDB successfully!");

    const surgyport = process.env.PORT || 9002;
    surgyServer.listen(surgyport, () => {
        console.log( `CMS Server On at port ${surgyport}...` );
    });
});