
import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { getDoctor, doctorSave, doctorUpdate } from "../service/doctorService";

import './dashboard.css';
import SearchDropdown from "../components/SearchDropdown";

const Doctor = () => {
  const [doctor,setDoctor] = useState({
    tid: "", experience: "", qualifications: "", doctorname:"" , email :"", phone:"", address:"" });
    const [selectedTreatmentId, setSelectedTreatmentId] = useState('');
    const [editLoadTreatment, setEditLoadTreatment] = useState(null);

    const { doctor_id } = useParams(); 
    const treatmentDropdownRef = useRef();

    const navigate = useNavigate();

    useEffect(()=>
    {
        const fetchEntity = async() =>
        {
            if( doctor_id )
            {   
              try
              {
                  const data = await getDoctor(doctor_id);
                  if( data?.cause !== undefined )
                  {
                      toast.error( "Error loading doctor: " + data?.cause );
                  }
                  else if( data?.entityFetched !== undefined )
                  {
                      setDoctor( data.entityFetched );
                      setEditLoadTreatment(data.treatment);
                  }
                  else
                  {
                      toast.info( "Doctor to edit not found." );
                  }
              }
              catch(err)
              {
                  toast.error( "Error loading doctor to edit : " + err.message );
              }
            }
        }

        fetchEntity();
    },[])

    useEffect(() => {
        if( ! doctor_id )
        {
            setDoctor({
                    tid: "", experience: "", qualifications: "", doctorname:"" , email :"", phone:"", address:"" });
                    setEditLoadTreatment(null);
        }
      }, [doctor_id]);    


      useEffect(()=>{
        setDoctor({ ...doctor,"tid":selectedTreatmentId });
      },[selectedTreatmentId]);

      useEffect(()=>{
        if( editLoadTreatment && treatmentDropdownRef.current )
        {
          treatmentDropdownRef?.current.loadDefault(editLoadTreatment);
        }
        else if( treatmentDropdownRef.current )
        {
          treatmentDropdownRef?.current.resetDropdown();
        }
      },[(editLoadTreatment && treatmentDropdownRef )]);

      const changeHandler = (event)=>{
    setDoctor( {...doctor,[event.target.name]:event.target.value} );
  }

  const saveDoctor = async ()=>{
    const data = await doctorSave(doctor);
    if( data?.cause !== undefined )
    {
        toast.error("Could not save doctor: " + data?.cause);
    }
    else if( data?.entityCreated !== undefined )
    {
        toast.success( "Doctor added Successfully !",{
            onClose: (reason)=>{
                    if (treatmentDropdownRef.current) {
                            treatmentDropdownRef.current.resetDropdown();
                    }
                  setDoctor({
                      experience: "", qualifications: "", doctorname:"" , email :"", phone:"", address:"" });
            },
            autoClose: 3000
        } );
    }
    else
    {
        toast.info(data.message);
    }
  }

  const updateDoctor = async() =>
  {
      try
      {
          const result = await doctorUpdate(doctor_id,doctor);
          const successMsg = result?.message || "Doctor updated successfully!";
          const isUpdated = result?.updated;
          notifyUpd(successMsg,isUpdated,result);
      }
      catch(err)
      {
          toast.error( "Could not update Doctor : " + err.message );
      }
  }
  const notifyUpd= ( apiMessage,isUpdated,result )=>
  {
    if( result?.cause !== undefined )
    {
      toast.error("Could not update doctor: " + result?.cause);
    }
    else if( isUpdated !== undefined && ! isUpdated )
    {
        toast.info(apiMessage, {
            onClose: (reason)=>{
                navigate("/admindashboard/delete-doctor");
            },
            autoClose: 3000
        });
    }
    else if( result?.putResult )
    {
        toast.error(apiMessage, {
            onClose: (reason) => {
                navigate("/admindashboard/delete-doctor");
            },
            autoClose: 3000
        });
    }
    else
    {
        toast.success(apiMessage, {
            onClose: (reason) => {
                navigate("/admindashboard/delete-doctor");
            },
            autoClose: 3000
        });
    }
  }

  const submitForm = (event)=>
  {
      event.preventDefault();

      if( doctor_id )
      {
        updateDoctor();
      }
      else
      {
        saveDoctor();
      }
  } 

  return (
    <>
      <main>
            <ToastContainer position='top-right' autoClose={3000} />        

      <section>
          <nav className="bc-divider ms-4 mt-0" aria-label="breadcrumb">
          <ol className="breadcrumb">
              <li className="breadcrumb-item"><NavLink to="/admindashboard/add-doctor">Dashboard</NavLink></li>
              <li className="breadcrumb-item active fwBold" aria-current="page">{doctor_id ? 'Edit' : 'Add'}&nbsp;Doctor</li>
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

                      <SearchDropdown 
                                  label="T.Name"
                                  apiUrl="http://localhost:9002/treatment"
                                  displayKey="treatmentname"
                                  ref={treatmentDropdownRef}
                                  selWidth='260px'
                                  dependentKey={null}
                                  dependentValue={null}
                                  onSelect={(item) => setSelectedTreatmentId(item ? item._id : '') }
                                />                        
                      </div>
                      <div className="col-md-6">
                        <input name='doctorname' placeholder='D.Name'
                        value={doctor.doctorname} className='form-control' onChange={changeHandler} />
                      </div>
                    </div>

                    <div className="row mb-4 justify-content-center">
                      <div className="col-md-6">
                        <input name='experience' placeholder='Experience'
                        value={doctor.experience} className='form-control' onChange={changeHandler} />
                      </div>
                      <div className="col-md-6">
                        <input name='qualifications' placeholder='Qualifications'
                        value={doctor.qualifications} className='form-control' onChange={changeHandler} />
                      </div>
                    </div>

                    <div className="row mb-4 justify-content-center">
                      <div className="col-md-6">
                        <input name='email' placeholder='Email'
                        value={doctor.email} className='form-control' onChange={changeHandler} />
                      </div>
                      <div className="col-md-6">
                        <input name='phone' placeholder='Phone'
                        value={doctor.phone} className='form-control' onChange={changeHandler} />
                      </div>
                    </div>

                    <div className="row mb-4 justify-content-center">
                      <div className="col-md-12">
                            <textarea value={doctor.address} name="address" placeholder='D.Address'
                                    onChange={changeHandler} className='form-control'>
                            </textarea>
                      </div>
                    </div>

                    <div className="row mb-4 text-center">
                      <div className="col-md-12">
                        <input type='submit' value={doctor_id ? 'Update Doctor' : 'Add Doctor'} className='btn btn-success' />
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

export default Doctor