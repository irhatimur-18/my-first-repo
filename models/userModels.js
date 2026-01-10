import mongoose from "mongoose";

const registerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  },
  roll:{
    type:String,
    required:true,
    timestamps:true
  },
});

const user = mongoose.model('user', registerSchema);

export default user;
// data ai jesa or sahi tarekay sy arrange ho or satmal main asan ho `
