
import mongoose from "mongoose";

const treatmentSchema = new mongoose.Schema({

    treatmentname:
    {
        type: String,
        required: true
    },
    description:
    {
        type: String,
        required: true
    }


});

export default mongoose.model( "treatments",treatmentSchema );