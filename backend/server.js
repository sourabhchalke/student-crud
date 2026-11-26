import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import mongoose from "mongoose"

import EmployeeRoute from './routes/employeeRoutes.js'

const app = express();

dotenv.config();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/employees',EmployeeRoute);

// Database Connection
mongoose
.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("MongoDB Connected.");
})
.catch((error)=>{
    console.log("Database Error",error.message);
});

app.listen(process.env.PORT,()=>{
    console.log("Server Running Successfully")
})


