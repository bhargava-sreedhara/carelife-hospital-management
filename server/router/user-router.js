
import express from 'express';
import User from '../model/userModel.js';

import bcrypt from 'bcrypt';

const userRouter = express.Router();

userRouter.route("/user")

.get((req,resp)=>{
})

.post(async(req,resp)=>{
    try
    {
        const { usertype, name, email, password, phone, address } = req.body;
        const newUser = new User({
            usertype:usertype,
            name: name,
            email: email,
            password: bcrypt.hashSync( password,10 ),
            phone: phone,
            address: address
        });
        const userCreated = await newUser.save();
        if( userCreated._id )
        {
            resp.send( {message: "User created successfully",userCreated} );
        }
        else
        {
            resp.send( {message: "User document could not be created properly"} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error saving user.",cause: err.message} );
    }
});

userRouter.route("/user/:email")

.get( async (req,resp)=>{
    try
    {
        const { email } = req.params; 
        const userFetched = await User.findOne( {"email":email} );
        if( userFetched )
        {
            resp.send( {userFetched} );
        }
        else
        {
            resp.send( {user: false} );
        }
    }
    catch(err)
    {
        throw err;
    }
});

export default userRouter;
