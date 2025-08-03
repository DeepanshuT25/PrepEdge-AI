import mongoose from "mongoose";

const roleSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        minlength: 2,
        maxlength: 70,
    }
},{
        collections : "roles",
    });

    roleSchema.index({ name: 1 });

export default mongoose.model("Role", roleSchema);