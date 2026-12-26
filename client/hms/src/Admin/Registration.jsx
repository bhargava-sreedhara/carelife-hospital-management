
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom"
import { userSave } from "../service/userService";
import { toast, ToastContainer } from "react-toastify";

const Registration = () => {

  const [user,setUser] = useState({
    usertype: "admin",name: "",email: "", password: "",phone: "",address: "" });

  const navigate = useNavigate();

  const changeHandler = (event)=>{
    setUser( {...user,[event.target.name]:event.target.value} )
  }

  const saveUser = async ()=>{
    const data = await userSave(user);
    if( data?.cause !== undefined )
    {
        toast.error("Could not save user: " + data?.cause);
    }
    else if( data?.userCreated !== undefined )
    {
        toast.success( "Registration Successful !",{
            onClose: (reason)=>{
              navigate("/admin-login");
            },
            autoClose: 3000
        } );
    }
    else
    {
        toast.info(data.message);
    }
  }

  const submitLogin = (event)=>
  {
      event.preventDefault();

      saveUser();
  } 

  return (
    <>
      <main>
            <ToastContainer position='top-right' autoClose={3000} />        

        <section>
            <nav className="bc-divider ms-4 mt-3" aria-label="breadcrumb">
            <ol className="breadcrumb">
                <li className="breadcrumb-item"><NavLink to="/admin-login">Home</NavLink></li>
                <li className="breadcrumb-item active fwBold" aria-current="page">Registration</li>
            </ol>
            </nav>
        </section>

      <section className='pt-2'>
        <div className="container">
            <h3 className='text-center mb-3 fwBold'>Create Admin</h3>
          <div className="row">

            <div className="col-md-4 mx-auto box_shadow pt-4">

              <div className='mx-auto'>

                <form onSubmit={submitLogin}>

                    <div className="row mb-4 justify-content-center">
                      <div className="col-md-6">
                        <input name='name' placeholder='Name'
                        value={user.name} className='form-control' onChange={changeHandler} />
                      </div>
                    </div>

                    <div className="row mb-4 justify-content-center">
                      <div className="col-md-6">
                        <input type="email" name='email' placeholder='Email'
                        value={user.email} className='form-control' onChange={changeHandler} />
                      </div>
                    </div>

                    <div className="row mb-4 justify-content-center">
                      <div className="col-md-6">
                        <input type="password" name='password' placeholder='Password'
                        value={user.password} className='form-control' onChange={changeHandler} />
                      </div>
                    </div>

                    <div className="row mb-4 justify-content-center">
                      <div className="col-md-6">
                        <input name='phone' placeholder='Phone'
                        value={user.phone} className='form-control' onChange={changeHandler} />
                      </div>
                    </div>

                    <div className="row mb-4 justify-content-center">
                      <div className="col-md-6">
                        <input name='address' placeholder='Address'
                        value={user.address} className='form-control' onChange={changeHandler} />
                      </div>
                    </div>

                    <div className="row mb-4 text-center">
                      <div className="col-md-12">
                        <input type='submit' value="Register" className='btn btn-primary' />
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

export default Registration