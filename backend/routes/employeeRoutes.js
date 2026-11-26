import express from "express";

const router = express.Router();

import EmployeeModel from "../models/Employee.js";

// Create Employee
router.post("/", async (req, res) => {
  try {
    const { name, email, age } = req.body;

    if (!name || !email || !age) {
      return res.json({ message: "Enter Details Correct" });
    }

    const employee = new EmployeeModel({
      name,
      email,
      age,
    });

    await employee.save();

    res
      .status(201)
      .json({ message: "Employee created successfully", employee });
  } catch (error) {
    res.status(400).json({
        message:error.message
    })
  }
});


// Get Employee
router.get("/",async(req,res)=>{
    try {
        
        const getUser=await EmployeeModel.find();
        res.status(201).json(getUser);

    } catch (error) {
        res.status(400).json({message:error.message});
    }
})

// Put(Update)
router.put("/:id",async(req,res)=>{

    try {
        
        const {id}=req.params;

        const updateUser = await EmployeeModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true,
                runValidators:true
            }
        )

        res.status(201).json(updateUser)

    } catch (error) {
        console.log("Error",error)
        res.status(400).json({message:error.message});

    }

})

// Delete
router.delete("/:id",async(req,res)=>{
    try {
        
        const deleteUser = await EmployeeModel.findByIdAndDelete(
            req.params.id
        )

        res.status(200).json({message:"Employee Deleted Successfully."});

    } catch (error) {
        res.status(400).json({message:error.message});
    }
})

export default router;