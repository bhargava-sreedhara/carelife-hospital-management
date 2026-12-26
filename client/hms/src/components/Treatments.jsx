
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom"

import { getTreatmentsList } from "../service/treatmentService";

import './Components.css';

const Treatments = () => {

  const [ treatments,setTreatments ] = useState([]);
  const [ loading,setLoading ] = useState(true);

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

  if( loading ) return <p className='mt-5 text-center'>Loading Treatments List...</p>

  return (

    <>

      <main>

          <section>
              <nav className="bc-divider ms-4 mt-3" aria-label="breadcrumb">
              <ol className="breadcrumb">
                  <li className="breadcrumb-item"><NavLink to="/">Home</NavLink></li>
                  <li className="breadcrumb-item active fwBold" aria-current="page">Treatments List</li>
              </ol>
              </nav>
          </section>

          <section>
                  <h3 className="text-center mt-4 mb-3">Our <span className="treatmentsHeading">Treatments</span></h3>
              <div className="container d-flex flex-row justify-content-center align-items-center mt-5">
                <div className="row">

                {
                  treatments.map((treatment)=>(
                    <div key={treatment._id} className="col-md-3 mb-4 me-4 pt-2 pb-3 treamentCard fwBold">
                       <NavLink className="aBlack" to={`/treatment-detail/${treatment._id}`}>{treatment.treatmentname}</NavLink>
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

export default Treatments