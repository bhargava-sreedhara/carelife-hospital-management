
import { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { getBlog, blogSave, blogUpdate } from "../service/blogService.js";

import './dashboard.css';

const Blog = () => {

    const [image, setImage] = useState(null);
    const [blog,setBlog] = useState({ title: "", content: "", imageUrl:"", imagePublicId: "" });

    const { blog_id } = useParams(); 

    const navigate = useNavigate();

    useEffect(()=>
    {
        const fetchEntity = async() =>
        {
            if( blog_id )
            {   
              try
              {
                  const data = await getBlog(blog_id);
                  if( data?.cause !== undefined )
                  {
                      toast.error( "Error loading blog: " + data?.cause );
                  }
                  else if( data?.entityFetched !== undefined )
                  {
                      setBlog( data.entityFetched );
                  }
                  else
                  {
                      toast.info( "Blog to edit not found." );
                  }
              }
              catch(err)
              {
                  toast.error( "Error loading blog to edit : " + err.message );
              }
            }
        }

        fetchEntity();
    },[])

    useEffect(() => {
        if( ! blog_id )
        {
            setBlog({ title: "", content: "", imageUrl:"", imagePublicId: "" });
        }
      }, [blog_id]);    

    const changeHandler = (event)=>{
        setBlog( {...blog,[event.target.name]:event.target.value} );
    }
    const fileHandler = (event)=>{
        setImage(event.target.files ? event.target.files[0] : null );
    }

    const setUpFormData = ()=>
    {
        const formData = new FormData();

        formData.append( "image",image );
        
        formData.append( "title",blog.title );
        formData.append( "content",blog.content );

        return formData;
    }
    const saveBlog = async ()=>{

        const data = await blogSave(setUpFormData());
        if( data?.cause !== undefined )
        {
            toast.error("Could not save blog: " + data?.cause);
        }
        else if( data?.entityCreated !== undefined )
        {
            toast.success( "Blog added Successfully !",{
                onClose: (reason)=>{
                    setBlog({ title: "", content: "", imageUrl:"", imagePublicId: "" });
                    setImages(null);
                },
                autoClose: 3000
            } );
        }
        else
        {
            toast.info(data.message);
        }
      }

    const updateBlog = async() =>
    {
        try
        {
            const result = await blogUpdate(blog_id,blog);
            const successMsg = result?.message || "Blog updated successfully!";
            const isUpdated = result?.updated;
            notifyUpd(successMsg,isUpdated,result);
        }
        catch(err)
        {
            toast.error( "Could not update Blog : " + err.message );
        }
    }
    const notifyUpd= ( apiMessage,isUpdated,result )=>
    {
        if( result?.cause !== undefined )
        {
        toast.error("Could not update blog: " + result?.cause);
        }
        else if( isUpdated !== undefined && ! isUpdated )
        {
            toast.info(apiMessage, {
                onClose: (reason)=>{
                    navigate("/admindashboard/delete-blog");
                },
                autoClose: 3000
            });
        }
        else if( result?.putResult )
        {
            toast.error(apiMessage, {
                onClose: (reason) => {
                    navigate("/admindashboard/delete-blog");
                },
                autoClose: 3000
            });
        }
        else
        {
            toast.success(apiMessage, {
                onClose: (reason) => {
                    navigate("/admindashboard/delete-blog");
                },
                autoClose: 3000
            });
        }
    }

    const submitForm = (event)=>
    {
        event.preventDefault();

        if( blog_id )
        {
            updateBlog();
        }
        else
        {
            saveBlog();
        }
    } 

    return (
    <>
      <main>
            <ToastContainer position='top-right' autoClose={3000} />        

      <section>
          <nav className="bc-divider ms-4 mt-0" aria-label="breadcrumb">
          <ol className="breadcrumb">
              <li className="breadcrumb-item"><NavLink to="/admindashboard/add-treatment">Dashboard</NavLink></li>
              <li className="breadcrumb-item active fwBold" aria-current="page">{blog_id ? 'Edit' : 'Add'}&nbsp;Blog</li>
          </ol>
          </nav>
      </section>

      <section className='pt-2'>
        <div className="container">
          <div className="row">

            <div className="col-md-6 ms-5 box_shadow px-4 pt-4 pb-3 formBgColor">

              <div className='mx-auto'>

                <form onSubmit={submitForm}>

                    <div className="row mb-4 justify-content-center">

                      <div className="col-md-6">
                        <input name='title' placeholder='Title'
                        value={blog.title} className='form-control' onChange={changeHandler} />
                      </div>
                      <div className="col-md-6">
                        <input type="file" name="image"
                        className='form-control' onChange={fileHandler} />
                      </div>

                    </div>

                    <div className="row mb-4 justify-content-center">
                      <div className="col-md-12">
                            <textarea value={blog.content} name="content" placeholder='Content'
                                    onChange={changeHandler} className='form-control'>
                            </textarea>
                      </div>
                    </div>

                    <div className="row mb-4 text-center">
                      <div className="col-md-12">
                        <input type='submit' value={blog_id ? 'Update Blog' : 'Add Blog'} className='btn btn-success' />
                      </div>
                    </div>

                </form>

              </div>

            </div>

          </div>
        </div>
      </section>

      </main>

    </>
  )
}

export default Blog