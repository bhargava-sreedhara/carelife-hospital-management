
import { NavLink, useNavigate } from "react-router-dom";

import { deleteTreatment, getTreatmentsList } from "../service/treatmentAdminService.js";
import DynamicDataTable from "../components/DynamicDataTable";
import { useEffect, useState } from "react";
import { toast, ToastContainer } from "react-toastify";

const DeleteTreatments = () => {

  const [ treatments,setTreatments ] = useState([]);
  const [ loading,setLoading ] = useState(true);

  const columnHeadings = [ "Name","Description" ];

  const columnsToBeUsed = [
        { data: 'treatmentname' },
        { data: 'description' }
  ]

  const navigate = useNavigate();

  useEffect(()=>{
    const fetchTreatments = async () =>{
      try
      {
          const data = await getTreatmentsList();
          setTreatments(data);
      }
      catch( error )
      {      
        toast.error( "Unable to Load Treatments List: " + error.message )
      }
      finally
      {
        setLoading(false);
      }
    }

    fetchTreatments();
  },[])

  const handleDelete = async (id) =>
  {
  try
    {
        const data = await deleteTreatment(id);
        if( data?.deletedSuccess )
        {
            toast.success( "Treatment deleted successfully !" )
        }
        else
        {
            toast.info( "Could not delete Treatment." )
        }
    }
    catch( err )
    {
        toast.error( "Could not delete treatment : " + err.message );
    }
    
    const updatedList = treatments.filter(item => item._id !== id);
    setTreatments(updatedList);
  }; 
  
  const onEdit = async (id) => {
    navigate( "/admindashboard/edit-treatment/" + id );
  }

  if( loading ) return <p className='mt-5 text-center'>Loading Treatments List...</p>

  return (
      <main>
            <ToastContainer position='top-right' autoClose={3000} />        

      <section>
          <nav className="bc-divider ms-4 mt-0" aria-label="breadcrumb">
          <ol className="breadcrumb">
              <li className="breadcrumb-item"><NavLink to="/admindashboard/add-treatment">Dashboard</NavLink></li>
              <li className="breadcrumb-item active fwBold" aria-current="page">Delete Treatment</li>
          </ol>
          </nav>
      </section>

      <section>

        <DynamicDataTable data={treatments} columnsToBeUsed={columnsToBeUsed} columnHeadings={columnHeadings} onDelete={handleDelete} onEdit={onEdit} />

      </section>

      </main>
  )
}

export default DeleteTreatments