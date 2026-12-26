
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom"

import { getBlogsList } from "../service/blogService";

import './Components.css';

const Blogs = () => {
  const [ blogs,setBlogs ] = useState([]);
  const [ loading,setLoading ] = useState(true);

  useEffect(()=>{
    const fetchBlogs = async () =>{
      try
      {
          const data = await getBlogsList();
          setBlogs(data);
      }
      catch( error )
      {      
        toast.error( "Unable to Load Blogs List: " + error.message )
      }
      finally
      {
        setLoading(false);
      }
    }

    fetchBlogs();
  },[])

  if( loading ) return <p className='mt-5 text-center'>Loading Blogs...</p>

  return (
    <>

      <main>

          <section>
              <nav className="bc-divider ms-4 mt-3" aria-label="breadcrumb">
              <ol className="breadcrumb">
                  <li className="breadcrumb-item"><NavLink to="/">Home</NavLink></li>
                  <li className="breadcrumb-item active fwBold" aria-current="page">Blogs</li>
              </ol>
              </nav>
          </section>

          <section>
              <div className="container d-flex flex-row justify-content-center align-items-center mt-4">
                <div className="row">

                    {
                      blogs.map ((blog)=>(

                      <div key={blog._id} className="card col-md-4 mb-4 me-5 pt-2 pt-4 pb-3 treamentCard" style={{"width": "18rem"}} >
                        <img src={`${blog.imageUrl}`} className="card-img-top"  />
                        <div className="card-body">
                          <h5 className="card-title">{blog.title}</h5>
                          <p className="card-text text-truncate">{blog.content}</p>
                          <a href="#" className="btn btn-primary">Read More</a>
                        </div>
                      </div>

                      ))
                    }
                  
                </div>
              </div>

          </section>

      </main>

    </>
  )
}

export default Blogs;