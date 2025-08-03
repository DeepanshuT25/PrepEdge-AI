import mongoose from "mongoose";

const jobTitleSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        minlength: 2,
        maxlength: 70,
    }
}, {
    collections : "jobTitles",
})

jobTitleSchema.index({name: 1});

export default mongoose.model("JobTitle", jobTitleSchema);