import mongoose from "mongoose";
const employeeSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    age:{
        type:Number,
        min:1
    }
},{timestamps:true});

const EmployeeModel = mongoose.model("Employee", employeeSchema);

export default EmployeeModel;