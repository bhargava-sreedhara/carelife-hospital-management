
import { useEffect, useState } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { getTreatmentWithDoctors } from "../service/treatmentService";

import './Components.css';

const TreatmentDetail = () => {

  const [treatment,setTreatment] = useState({
    treatmentname: "",description: "" });
  const [ doctors,setDoctors ] = useState([]);

    const { treatment_id } = useParams(); 

    const navigate = useNavigate();

    const goToBookAppointment = (doctor) =>
    {
        const dataToPass = { treatment,doctor };
        navigate("/book-appointment", { state: dataToPass });
    }

    useEffect(()=>
    {
        const fetchEntity = async() =>
        {
            try
            {
                const data = await getTreatmentWithDoctors(treatment_id);
                if( data?.cause !== undefined )
                {
                    toast.error( "Error loading treatment: " + data?.cause );
                }
                else if( data?.entityFetched !== undefined )
                {
                    setTreatment( data.entityFetched );
                    setDoctors( data.doctorsList );
                }
                else
                {
                    toast.info( "Treatment not found." );
                }
            }
            catch(err)
            {
                toast.error( "Error loading treatment: " + err.message );
            }
        }

        fetchEntity();
    },[])

  return (
    <>

      <main>
            <ToastContainer position='top-right' autoClose={3000} />        

          <section>
              <nav className="bc-divider ms-4 mt-3" aria-label="breadcrumb">
              <ol className="breadcrumb">
                  <li className="breadcrumb-item"><NavLink to="/">Home</NavLink></li>
                  <li className="breadcrumb-item"><NavLink to="/treatments">Treatments</NavLink></li>
                  <li className="breadcrumb-item active fwBold" aria-current="page">Treatment Detail</li>
              </ol>
              </nav>
          </section>

          <section>
                    <h3 className="text-center">{treatment.treatmentname}</h3>
                    <div className="container p-5 paraDisplay">
                        {treatment.description}
                    </div>
          </section>

          <section>
            <div className="container mt-4 mb-4">
                    <div className="row">
                {
                    doctors.map((doctor,index)=>(

                        <div key={index} className="col-md-4 mb-3">
                            <div className="card">
                            <h5 className="card-header">Dr. {doctor.doctorname}</h5>
                            <div className="card-body">
                                <h5 className="card-title">{doctor.qualifications}</h5>
                                <p className="card-text">{doctor.experience}</p>
                                <button className="btn btn-primary" onClick={()=>goToBookAppointment(doctor)}>Book Appointment</button>
                            </div>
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

export default TreatmentDetail