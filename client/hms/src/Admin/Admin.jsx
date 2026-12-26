
import { useEffect, useState } from 'react';
import  './Admin.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import { checkLogin } from '../service/loginService.js';
import { useAuth } from '../context/AuthContext.jsx';

const Admin = () => {

  const { token,login } = useAuth();

  const [user,setUser] = useState({
    email: "", password: "" });

  const navigate = useNavigate();

  const changeHandler = (event)=>{
    setUser( {...user,[event.target.name]:event.target.value} )
  }

  const loginCheck = async ()=>{
    const data = await checkLogin(user);
    if( data?.cause !== undefined )
    {
        toast.error("Could not check login: " + data?.cause);
    }
    else if( data?.userNotFound !== undefined )
    {
        toast.info("Invalid email.");
    }
    else if( data?.passwordMismatch !== undefined )
    {
        toast.info("Invalid password.");
    }
    else
    {
        toast.success( "Login Successful !",{
            onClose: (reason)=>{
              login( data?.token );
            },
            autoClose: 3000
        } );
    }
  }

  const submitLogin = (event)=>
  {
      event.preventDefault();

      loginCheck();
  } 

  useEffect(()=>{
    if( token )
    {
        navigate("/admindashboard");
    }
  },[token]);

  return (
      <main>
            <ToastContainer position='top-right' autoClose={3000} />        

      <section>
          <nav className="bc-divider ms-4 mt-3" aria-label="breadcrumb">
          <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="#">Home</a></li>
              <li className="breadcrumb-item active fwBold" aria-current="page">Admin Login</li>
          </ol>
          </nav>
      </section>

      <section className='pt-4'>
        <div className="container">
            <h3 className='text-center mb-3 fwBold'>Admin Login</h3>
          <div className="row">

            <div className="col-md-7 mx-auto box_shadow pt-4">

              <div className='mx-auto'>

                <form onSubmit={submitLogin}>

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

                    <div className="row mb-4 text-center">
                      <div className="col-md-12">
                        <input type='submit' value="Login" className='btn btn-primary' />
                      </div>
                    </div>

                </form>

                    <div className="row mb-4 text-center fwBold">
                      <div className='col-md-6'>
                        <NavLink to="/">Forgot Password !</NavLink>
                      </div>
                      <div className='col-md-6'>
                        <NavLink to="/register">Create New User ?</NavLink>
                      </div>
                    </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      </main>
  )
}

export default Admin