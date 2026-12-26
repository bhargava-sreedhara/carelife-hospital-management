
import mongoose from 'mongoose';

const doctorSchema = new mongoose.Schema({
    tid:
    {
        type: String,
        required: true
    },
    experience:
    {
        type: String,
        required: true
    },
    qualifications:
    {
        type: String,
        required: true
    },
    doctorname:
    {
        type: String,
        required: true
    },
    email:
    {
        type: String,
        required: true
    },
    phone:
    {
        type: String,
        required: true
    },
    address:
    {
        type: String,
        required: false
    }

});

export default mongoose.model( "doctors",doctorSchema );