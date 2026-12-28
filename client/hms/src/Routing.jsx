
import { Routes, Route, Navigate } from 'react-router-dom';
import ContactUs from './components/ContactUs';
import BookAppointment from './components/BookAppointment';
import Treatments from './components/Treatments';
import About from './components/About';
import Home from './Home';
import Registration from './Admin/Registration';
import Admin from './Admin/Admin';
import Layout from './pages/Layout';
import AddTreatment from './Admin-Dashboard/AddTreatment';
import DeleteTreatments from './Admin-Dashboard/DeleteTreatments';
import TreatmentDetail from './components/TreatmentDetail';
import Doctor from './Admin-Dashboard/Doctor';
import DeleteDoctors from './Admin-Dashboard/DeleteDoctors';
import DashboardProtector from './DashboardProtector';
import Blog from './Admin-Dashboard/Blog';

import Blogs from './components/Blogs';
import DeleteBlogs from './Admin-Dashboard/DeleteBlogs';

import { BASE_API_URL } from './config/api-client';

const Routing = () => {
  return (
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/about-us" element={<About />} />
        <Route path="/treatments" element={<Treatments />} />
        <Route path="/treatment-detail/:treatment_id" element={<TreatmentDetail />} />
        <Route path="/book-appointment" element={<BookAppointment apiUrl={BASE_API_URL} />} />
        <Route path="/blog" element={<Blogs />} />
        <Route path="/contact-us" element={<ContactUs />} />

        <Route path="/admin-login" element={<Admin />} />
        <Route path="/register" element={<Registration />} />

                {/* Parent Layout Route */}
                <Route path="/admindashboard" element={
                            <DashboardProtector>
                                <Layout />
                            </DashboardProtector>
                    }>

                    <Route index element={<Navigate to="/admindashboard/add-treatment" replace />} />

                {/* Nested Child Routes */}
                    <Route path='add-treatment' element={<AddTreatment />} />
                    <Route path='add-doctor' element={<Doctor apiUrl={BASE_API_URL} />} />
                    <Route path='add-blog' element={<Blog />} />
                    <Route path='edit-treatment/:treatment_id' element={<AddTreatment />} />
                    <Route path='edit-doctor/:doctor_id' element={<Doctor apiUrl={BASE_API_URL} />} />
                    <Route path='delete-treatment' element={<DeleteTreatments />} />
                    <Route path='delete-doctor' element={<DeleteDoctors />} />
                    <Route path='delete-blog' element={<DeleteBlogs />} />
                    <Route path='edit-blog/:blog_id' element={<Blog />} />

                </Route>

      </Routes>
  )
}

export default Routing
