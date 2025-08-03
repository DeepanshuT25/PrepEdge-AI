import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        minlength: 2,
        maxlength: 100,
    }
}, {
    collections: "companies",
})

companySchema.index({name: 1});

export default mongoose.model("Company", companySchema)