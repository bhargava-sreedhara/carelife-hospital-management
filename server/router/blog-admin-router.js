
import express from 'express';
import Blog from '../model/blogModel.js';
import uploadCloud from '../config/cloudinary.js';
import { v2 as cloudinary } from 'cloudinary';

const blogAdminRouter = express.Router();

blogAdminRouter.route("/blogCRUD")

.get(async (req,resp)=>{
    try
    {
        const entitiesList = await Blog.find();
        if( entitiesList.length > 0 )
        {
            resp.send( {message: "Blogs List.",entitiesList} );
        }
        else
        {
            resp.send( {message: "No Blogs found.",entitiesList} );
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
        const newEntity = new Blog( req.body );
        const entityCreated = await newEntity.save();
        if( entityCreated._id )
        {
            resp.send( {message: "Blog created successfully.",entityCreated} );
        }
        else
        {
            resp.send( {message: "Blog document could not be created properly."} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error saving blog.",cause: err.message} );
    }
});

blogAdminRouter.route("/blogCRUD/upload")

.post( uploadCloud.single('image'), async (req, resp) => {
    try
    {
        if( ! req.file )
        {
            return resp.send({ message: "Please upload a file." });
        }

        const newBlog = new Blog({
            title: req.body.title,
            content: req.body.content,
            imageUrl: req.file.path,
            imagePublicId: req.file.filename
        });

        const entityCreated = await newBlog.save();
        if( entityCreated._id )
        {
            resp.send( {message: "Blog created successfully.",entityCreated} );
        }
        else
        {
            resp.send( {message: "Blog document could not be created properly."} );
        }

    }
    catch(err)
    {
        resp.send( {message: "Error saving blog.",cause: err.message} );
    }
});

blogAdminRouter.route("/blogCRUD/:tid")

.get(async (req,resp)=>{
    try
    {
        const { tid } = req.params;
        const entityFetched = await Blog.findOne( {"_id":tid} );
        if( ! entityFetched )
        {
            resp.send( {message: "Blog not found.",entityNotFound: true} );
        }
        else
        {
            resp.send( {message: "Blog fetch successful.",entityFetched} );
        }
    }
    catch(err)
    {
        resp.send( {message: "Error fetching blog.",cause: err.message} );
    }
})

.put(async (req,resp)=>{
    try
    {
        const { tid } = req.params;
        const putResult = await Blog.updateOne( {"_id":tid},{$set:req.body} );
        if( putResult.modifiedCount > 0 )
        {
            resp.send( {message:"Blog updated successfully."} );
        }
        else
        {
            if( putResult.matchedCount > 0 )
            {
                resp.send( {message: "No Changes, blog not updated", putResult, "updated": false} )
            }
            else
            {
                resp.send( {message: "Blog not found: Not Updated.", putResult} )
            }
        }
    }
    catch(err)
    {
        resp.send( {message: "Error updating blog.",cause: err.message} );
    }
})

.delete( async (req,resp)=>{
    try
    {
        const { tid } = req.params;

        const blog = await Blog.findById(tid);
        if( ! blog )
        {
            resp.send( {message: "Requested blog not found."} );
        }

        const delResult = await Blog.deleteOne( {"_id": tid} );
        if( delResult.deletedCount > 0 )
        {
            if( blog.imagePublicId )
            {
                await cloudinary.uploader.destroy(blog.imagePublicId, { invalidate: true });
            }

            resp.send( {message: "Deleted Blog Successfully.",deletedSuccess: true} );
        }
    }
    catch
    {
        resp.send( {message: "Error deleting blog.",cause: err.message} );
    }
});

export default blogAdminRouter;
