
import { NavLink, useNavigate } from "react-router-dom";

import { deleteBlog, getBlogsList } from "../service/blogService";
import DynamicDataTable from "../components/DynamicDataTable";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

const DeleteBlogs = () => {

  const [ blogs,setBlogs ] = useState([]);
  const [ loading,setLoading ] = useState(true);

  const columnHeadings = [ "Title","Content" ];

  const columnsToBeUsed = [
        { data: 'title' },
        { data: 'content' }
  ]

  const navigate = useNavigate();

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

  const handleDelete = async (id) =>
  {
  try
    {
        const data = await deleteBlog(id);
        if( data?.deletedSuccess )
        {
            toast.success( "Blog deleted successfully !" )
        }
        else
        {
            toast.info( "Could not delete Blog." )
        }
    }
    catch( err )
    {
        toast.error( "Could not delete blog : " + err.message );
    }
    
    const updatedList = blogs.filter(item => item._id !== id);
    setBlogs(updatedList);
  }; 
  
  const onEdit = async (id) => {
    navigate( "/admindashboard/edit-blog/" + id );
  }

  if( loading ) return <p className='mt-5 text-center'>Loading Blogs List...</p>

  return (
      <main>
            <ToastContainer position='top-right' autoClose={3000} />        

      <section>
          <nav className="bc-divider ms-4 mt-0" aria-label="breadcrumb">
          <ol className="breadcrumb">
              <li className="breadcrumb-item"><NavLink to="/admindashboard/add-blog">Dashboard</NavLink></li>
              <li className="breadcrumb-item active fwBold" aria-current="page">Delete Blog</li>
          </ol>
          </nav>
      </section>

      <section>

        <DynamicDataTable data={blogs} columnsToBeUsed={columnsToBeUsed} columnHeadings={columnHeadings} onDelete={handleDelete} onEdit={onEdit} />

      </section>

      </main>
  )
}

export default DeleteBlogs