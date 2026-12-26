
import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation, useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { getAppointment, appointmentSave, appointmentUpdate } from "../service/appointmentService";

import './Components.css';
import SearchDropdown from "../components/SearchDropdown";


const BookAppointment = () => {
  const [appointment,setAppointment] = useState({
    tid: "", did: "", name: "", email :"", phone:"", subject:"",message: "" });
    const [selectedTreatmentId, setSelectedTreatmentId] = useState('');
    const [editLoadTreatment, setEditLoadTreatment] = useState(null);
    const [selectedDoctor, setSelectedDoctor] = useState('');
    const [editLoadDoctor, setEditLoadDoctor] = useState(null);

    const location = useLocation();
    const bookingData = location.state;

    const { appointment_id } = useParams(); 
    const treatmentDropdownRef = useRef();
    const doctorDropdownRef = useRef();

    const navigate = useNavigate();

    useEffect(()=>
    {
        const fetchEntity = async() =>
        {
            if( appointment_id )
            {   
              try
              {
                  const data = await getAppointment(appointment_id);
                  if( data?.cause !== undefined )
                  {
                      toast.error( "Error loading appointment: " + data?.cause );
                  }
                  else if( data?.entityFetched !== undefined )
                  {
                      setAppointment( data.entityFetched );
                      setEditLoadTreatment(data.treatment);
                      setEditLoadDoctor(data.doctor);
                  }
                  else
                  {
                      toast.info( "Appointment to edit not found." );
                  }
              }
              catch(err)
              {
                  toast.error( "Error loading appointment to edit : " + err.message );
              }
            }
        }

        fetchEntity();
    },[])

    useEffect(() => {
        if( ! appointment_id )
        {
            setAppointment({
                    tid: "", did: "", name: "", email :"", phone:"", subject:"",message: "" });
                    setEditLoadTreatment(null);
                    setEditLoadDoctor(null);
        }
      }, [appointment_id]);    


      useEffect(()=>{
        setAppointment({ ...appointment,"tid":selectedTreatmentId });
      },[selectedTreatmentId]);

      useEffect(()=>{
        setAppointment({ ...appointment,"did":selectedDoctor?._id });
      },[selectedDoctor]);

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

      useEffect(()=>{
        if( editLoadDoctor && doctorDropdownRef.current )
        {
          doctorDropdownRef?.current.loadDefault(editLoadDoctor);
        }
        else if( doctorDropdownRef.current )
        {
          doctorDropdownRef?.current.resetDropdown();
        }
      },[(editLoadDoctor && doctorDropdownRef )]);

      useEffect(()=>{
        setEditLoadTreatment(bookingData?.treatment);
        setEditLoadDoctor(bookingData?.doctor);

        setSelectedTreatmentId( bookingData?.treatment?._id );
        setSelectedDoctor(bookingData?.doctor);
        setAppointment( {...appointment,"tid":bookingData?.treatment?._id,"did": bookingData?.doctor._id} );
      },[bookingData]);

      const changeHandler = (event)=>
      {
        setAppointment( {...appointment,[event.target.name]:event.target.value} );
      }

      const saveAppointment = async ()=>{
        const data = await appointmentSave(appointment);
        if( data?.cause !== undefined )
        {
            toast.error("Could not save appointment: " + data?.cause);
        }
        else if( data?.entityCreated !== undefined )
        {
            toast.success( "Appointment added Successfully !",{
                onClose: (reason)=>{
                        if (treatmentDropdownRef.current) {
                                treatmentDropdownRef.current.resetDropdown();
                        }
                        if (doctorDropdownRef.current) {
                                doctorDropdownRef.current.resetDropdown();
                        }
                      setAppointment({
                          tid: "", did: "", name: "", email :"", phone:"", subject:"",message: "" });
                },
                autoClose: 3000
            } );
        }
        else
        {
            toast.info(data.message);
        }
      }

      const updateAppointment = async() =>
      {
          try
          {
              const result = await appointmentUpdate(appointment_id,appointment);
              const successMsg = result?.message || "Appointment updated successfully!";
              const isUpdated = result?.updated;
              notifyUpd(successMsg,isUpdated,result);
          }
          catch(err)
          {
              toast.error( "Could not update Appointment : " + err.message );
          }
      }
      const notifyUpd= ( apiMessage,isUpdated,result )=>
      {
        if( result?.cause !== undefined )
        {
          toast.error("Could not update appointment: " + result?.cause);
        }
        else if( isUpdated !== undefined && ! isUpdated )
        {
            toast.info(apiMessage, {
                onClose: (reason)=>{
                    navigate("/admindashboard/delete-appointment");
                },
                autoClose: 3000
            });
        }
        else if( result?.putResult )
        {
            toast.error(apiMessage, {
                onClose: (reason) => {
                    navigate("/admindashboard/delete-appointment");
                },
                autoClose: 3000
            });
        }
        else
        {
            toast.success(apiMessage, {
                onClose: (reason) => {
                    navigate("/admindashboard/delete-appointment");
                },
                autoClose: 3000
            });
        }
      }

      const submitForm = (event)=>
      {
          event.preventDefault();

          if( appointment_id )
          {
            updateAppointment();
          }
          else
          {
            saveAppointment();
          }
      } 

  return (
    <>
      <main>
            <ToastContainer position='top-right' autoClose={3000} />        

      <section>
          <nav className="bc-divider ms-4 mt-3" aria-label="breadcrumb">
          <ol className="breadcrumb">
              <li className="breadcrumb-item"><NavLink to="/">Home</NavLink></li>
              <li className="breadcrumb-item active fwBold" aria-current="page">Book&nbsp;Appointment</li>
          </ol>
          </nav>
      </section>

      <section className='pt-2'>
        <div className="container">
          <div className="row">

            <div className="col-md-6 mx-auto box_shadow px-4 pt-4 pb-3 formBgColor">

              <div className='mx-auto'>

                <form onSubmit={submitForm}>

                    <div className="row mb-4 justify-content-center">
                      <div className="col-md-6">

                      <SearchDropdown 
                                  label="T.Name"
                                  apiUrl="http://localhost:9002/treatment"
                                  displayKey="treatmentname"
                                  ref={treatmentDropdownRef}
                                  selWidth='280px'
                                  dependentKey={null}
                                  dependentValue={null}
                                  onSelect={(item) => {setSelectedTreatmentId(item ? item._id : '');selectedDoctor?.tid != item?._id && doctorDropdownRef?.current ? doctorDropdownRef?.current.resetDropdown(): '';} }
                                />                        
                      </div>
                      <div className="col-md-6">

                      <SearchDropdown 
                                  label="D.Name"
                                  apiUrl="http://localhost:9002/doctor"
                                  displayKey="doctorname"
                                  ref={doctorDropdownRef}
                                  selWidth='280px'
                                  dependentKey="tid"
                                  dependentValue={selectedTreatmentId}
                                  onSelect={(item) => setSelectedDoctor(item ? item : null) }
                                />                        
                      
                      </div>

                    </div>

                    <div className="row mb-4 justify-content-center">
                      <div className="col-md-6">
                        <input name='name' placeholder='Name'
                        value={appointment.name} className='form-control' onChange={changeHandler} />
                      </div>
                      <div className="col-md-6">
                        <input name='email' placeholder='Email'
                        value={appointment.email} className='form-control' onChange={changeHandler} />
                      </div>
                    </div>

                    <div className="row mb-4 justify-content-center">
                      <div className="col-md-6">
                        <input name='phone' placeholder='Phone'
                        value={appointment.phone} className='form-control' onChange={changeHandler} />
                      </div>
                      <div className="col-md-6">
                        <input name='subject' placeholder='Subject'
                        value={appointment.subject} className='form-control' onChange={changeHandler} />
                      </div>
                    </div>

                    <div className="row mb-4 justify-content-center">
                      <div className="col-md-12">
                            <textarea value={appointment.message} name="message" placeholder='Message'
                                    onChange={changeHandler} className='form-control'>
                            </textarea>
                      </div>
                    </div>

                    <div className="row mb-4 text-center">
                      <div className="col-md-12">
                        <input type='submit' value={appointment_id ? 'Update Appointment' : 'Book Appointment'} className='btn btn-success' />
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

export default BookAppointment;