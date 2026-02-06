import mongoose from "mongoose"
const hospitalSchema = new mongoose.Schema({
  name:{
    type: string,
    required: true
  },
  adress:{
    type: string,
    required: true
  },
  city:{
    type: string,
    required: true
  },
  pincodes:{
    type: string,
    required: true
  },
  specialisations:[
    {
    type: string,
     }
]
},{timestamps: true})
export const Hospital = mongoose.model("Hospital",hospitalSchema);