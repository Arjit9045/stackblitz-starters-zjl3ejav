import mongoose from "mongoose"
const patientSchema = new mongoose.Schema({
  name:{
    type: string,
    required: true
  },
  diagonseWith:{
    type: string,
    required: true
  },
  adress:{
    type: string,
    required: true
  },
  age:{
    type: Number,
    required: true
  },
  bloodGroup:{
    type: string,
    required: true
  },
  gender:{
    type: string,
    required: true,
    rnum:["M","F","others"]
  },
  admittedIn:{
    type: mongoose.Schema.Types.ObjectId,
    ref:"Hospital"
  }
},{timestamps: true})
export const Patient = mongoose.model("Patient",patientSchema);