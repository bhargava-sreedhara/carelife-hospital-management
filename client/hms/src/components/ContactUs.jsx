
import { NavLink } from 'react-router-dom';
import './Components.css';

const ContactUs = () => {
  return (
      <main>

      <section>
          <nav className="bc-divider ms-4 mt-3" aria-label="breadcrumb">
          <ol className="breadcrumb">
              <li className="breadcrumb-item"><NavLink to="/">Home</NavLink></li>
              <li className="breadcrumb-item active fwBold" aria-current="page">Contact Us</li>
          </ol>
          </nav>
      </section>

      <section className='py-4'>
        <div className="container">
          <div className="row mb-2">

            <div className="col-md-4">

              <div className="box_shadow address">
                  <div className="contactusIcons">
                    <i className="fa-solid fa-map"></i>
                  </div>
                  <h5 className='mb-3'>Address</h5>
                  <p>
                    Plot Number 40, Second Floor,
                    Vittal Rao Nagar,
                    Madhapur, Hyderabad,
                    Telangana 500081
                  </p>
              </div>

            </div>


            <div className="col-md-4">

              <div className="box_shadow address">
                  <div className="contactusIcons">
                    <i className="fa-solid fa-phone"></i>
                  </div>
                  <h5 className='mb-3'>Phone</h5>
                  <p>+91 6309547252<br />+91 7993372833</p>
              </div>

            </div>


            <div className="col-md-4">

              <div className="box_shadow address">
                  <div className="contactusIcons">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <h5 className='mb-3'>Email</h5>
                  <p>bhargava.aapthi@gmail.com<br />iambala.ts@gmail.com</p>
              </div>

            </div>
          </div>
        </div>
      </section>

      <section className='mt-2 pb-4 contactForm'>
        <div className="container">
          <div className="row">

            <div className="col-md-7 mx-auto box_shadow mt-4 pt-4 formBgColor">

              <div className="row mb-4">
                <div className="col-md-6">
                  <input type="text" name='name' placeholder='Name' className='form-control' />
                </div>
                <div className="col-md-6">
                  <input type="email" name='email' placeholder='Email' className='form-control' />
                </div>
              </div>

              <div className="row mb-4">
                <div className="col-md-6">
                  <input type="text" name='phone' placeholder='Phone' className='form-control' />
                </div>
                <div className="col-md-6">
                  <input type="text" name='subject' placeholder='Subject' className='form-control' />
                </div>
              </div>

              <div className="row mb-4">
                <div className="col-md-12">
                  <textarea name="message" placeholder='Message' className='form-control'>
                  </textarea>
                </div>
              </div>

              <div className="row mb-4">
                <div className="col-md-12">
                  <input type='submit' value="Send Message" className='btn btn-success' />
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      </main>

  )
}

export default ContactUs;