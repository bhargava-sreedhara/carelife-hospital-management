
import jwt from 'jsonwebtoken';
import 'dotenv/config';

const jwtAuthMiddleware = (req,resp,next)=>{
    const token = req.header( "x-token" );
    if( ! token )
    {
        return resp.send( {message: "No token found",noTokenFound: true } );
    }

    try
    {
        const decode = jwt.verify(token,process.env.JWT_SECRET);
        req.user = decode.user;

        next();
    }
    catch(err)
    {
        return resp.status(401).json({ message: "Invalid or expired token", invalidToken: true });
    }
}

export default jwtAuthMiddleware;