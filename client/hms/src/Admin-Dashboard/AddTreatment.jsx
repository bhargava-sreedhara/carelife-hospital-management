
import { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { getTreatment, treatmentSave, treatmentUpdate } from "../service/treatmentAdminService.js";

import './dashboard.css';

const AddTreatment = () => {

  const [treatment,setTreatment] = useState({
    treatmentname: "",description: "" });

    const { treatment_id } = useParams(); 

    const navigate = useNavigate();

    useEffect(()=>
    {
        const fetchEntity = async() =>
        {
            if( treatment_id )
            {   
              try
              {
                  const data = await getTreatment(treatment_id);
                  if( data?.cause !== undefined )
                  {
                      toast.error( "Error loading treatment: " + data?.cause );
                  }
                  else if( data?.entityFetched !== undefined )
                  {
                      setTreatment( data?.entityFetched );
                  }
                  else
                  {
                      toast.info( "Treatment to edit not found." );
                  }
              }
              catch(err)
              {
                  toast.error( "Error loading treatment to edit : " + err.message );
              }
            }
        }

        fetchEntity();
    },[])

    useEffect(() => {
        if( ! treatment_id )
        {
            setTreatment({ treatmentname: "",description: "" });
        }
      }, [treatment_id]);    

  const changeHandler = (event)=>{
    setTreatment( {...treatment,[event.target.name]:event.target.value} )
  }

  const saveTreatment = async ()=>{
    const data = await treatmentSave(treatment);
    if( data?.cause !== undefined )
    {
        toast.error("Could not save treatment: " + data?.cause);
    }
    else if( data?.entityCreated !== undefined )
    {
        toast.success( "Treatment added Successfully !",{
            onClose: (reason)=>{
                setTreatment({ treatmentname: "",description: "" });
            },
            autoClose: 3000
        } );
    }
    else
    {
        toast.info(data.message);
    }
  }

  const updateTreatment = async() =>
  {
      try
      {
          const result = await treatmentUpdate(treatment_id,treatment);
          const successMsg = result?.message || "Treatment updated successfully!";
          const isUpdated = result?.updated;
          notifyUpd(successMsg,isUpdated,result);
      }
      catch(err)
      {
          toast.error( "Could not update Treatment : " + err.message );
      }
  }
  const notifyUpd= ( apiMessage,isUpdated,result )=>
  {
    if( result?.cause !== undefined )
    {
      toast.error("Could not update treatment: " + result?.cause);
    }
    else if( isUpdated !== undefined && ! isUpdated )
    {
        toast.info(apiMessage, {
            onClose: (reason)=>{
                navigate("/admindashboard/delete-treatment");
            },
            autoClose: 3000
        });
    }
    else if( result?.putResult )
    {
        toast.error(apiMessage, {
            onClose: (reason) => {
                navigate("/admindashboard/delete-treatment");
            },
            autoClose: 3000
        });
    }
    else
    {
        toast.success(apiMessage, {
            onClose: (reason) => {
                navigate("/admindashboard/delete-treatment");
            },
            autoClose: 3000
        });
    }
  }

  const submitForm = (event)=>
  {
      event.preventDefault();

      if( treatment_id )
      {
        updateTreatment();
      }
      else
      {
        saveTreatment();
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
              <li className="breadcrumb-item active fwBold" aria-current="page">{treatment_id ? 'Edit' : 'Add'}&nbsp;Treatment</li>
          </ol>
          </nav>
      </section>

      <section className='pt-2'>
        <div className="container">
          <div className="row">

            <div className="col-md-6 ms-5 box_shadow pt-4 formBgColor">

              <div className='mx-auto'>

                <form onSubmit={submitForm}>

                    <div className="row mb-4 justify-content-center">
                      <div className="col-md-9">
                        <input name='treatmentname' placeholder='T.Name'
                        value={treatment.treatmentname} className='form-control' onChange={changeHandler} />
                      </div>
                    </div>

                    <div className="row mb-4 justify-content-center">
                      <div className="col-md-9">
                            <textarea value={treatment.description} name="description" placeholder='T.Desc'
                                    onChange={changeHandler} className='form-control'>
                            </textarea>
                      </div>
                    </div>

                    <div className="row mb-4 text-center">
                      <div className="col-md-12">
                        <input type='submit' value={treatment_id ? 'Update Treatment' : 'Add Treatment'} className='btn btn-success' />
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

export default AddTreatment