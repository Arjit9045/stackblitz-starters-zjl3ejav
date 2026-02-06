import mongoose from "mongoose"
const doctorSchema = new mongoose.Schema({
  name:{
    type: string,
    required: true
  },
  salary:{
    type: string,
    required: true
  },
  qualifications:{
    type: string,
    required: true
  },
  experieneInYears:{
    type: Number,
    default: 0
  },
  worksInHospitals:[
{
  type: mongoose.Schema.Types.ObjectId,
  ref: "Hospital"
}
  ]
},{timestamps: true})
export const Doctor = mongoose.model("Doctor",doctorSchema);