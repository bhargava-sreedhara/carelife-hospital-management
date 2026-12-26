
import { NavLink, useNavigate } from "react-router-dom";

import { deleteDoctor, getDoctorsList } from "../service/doctorService";
import DynamicDataTable from "../components/DynamicDataTable";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

const DeleteDoctors = () => {

  const [ doctors,setDoctors ] = useState([]);
  const [ loading,setLoading ] = useState(true);

  const columnHeadings = [ "Name","Experience","Qualifications","Phone" ];

  const columnsToBeUsed = [
        { data: 'doctorname' },
        { data: 'experience' },
        { data: 'qualifications' },
        { data: 'phone' }
  ]

  const navigate = useNavigate();

  useEffect(()=>{
    const fetchDoctors = async () =>{
      try
      {
          const data = await getDoctorsList();
          setDoctors(data);
      }
      catch( error )
      {      
        toast.error( "Unable to Load Doctors List: " + error.message )
      }
      finally
      {
        setLoading(false);
      }
    }

    fetchDoctors();
  },[])

  const handleDelete = async (id) =>
  {
  try
    {
        const data = await deleteDoctor(id);
        if( data?.deletedSuccess )
        {
            toast.success( "Doctor deleted successfully !" )
        }
        else
        {
            toast.info( "Could not delete Doctor." )
        }
    }
    catch( err )
    {
        toast.error( "Could not delete doctor : " + err.message );
    }
    
    const updatedList = doctors.filter(item => item._id !== id);
    setDoctors(updatedList);
  }; 
  
  const onEdit = async (id) => {
    navigate( "/admindashboard/edit-doctor/" + id );
  }

  if( loading ) return <p className='mt-5 text-center'>Loading Doctors List...</p>

  return (
      <main>
            <ToastContainer position='top-right' autoClose={3000} />        

      <section>
          <nav className="bc-divider ms-4 mt-0" aria-label="breadcrumb">
          <ol className="breadcrumb">
              <li className="breadcrumb-item"><NavLink to="/admindashboard/add-doctor">Dashboard</NavLink></li>
              <li className="breadcrumb-item active fwBold" aria-current="page">Delete Doctor</li>
          </ol>
          </nav>
      </section>

      <section>

        <DynamicDataTable data={doctors} columnsToBeUsed={columnsToBeUsed} columnHeadings={columnHeadings} onDelete={handleDelete} onEdit={onEdit} />

      </section>

      </main>
  )
}

export default DeleteDoctors