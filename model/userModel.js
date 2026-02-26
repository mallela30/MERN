import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import express from 'express';

const userSchema=new mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  email:{
    type:String,
    required:true
  },
  address:{
    type:String,
    required:true
  },
  username:{
    type:String,
    required:true
  },
  password:{
    type:String,
    required:true
  }
});

userSchema.pre('save',async function(next){
  const user=this;
  if(!user.isModified('password')) return next();
  try{
    const salt=await bcrypt.genSalt(10);
    const hashedPassword=await bcrypt.hash(user.password,salt);
    user.password=hashedPassword;
  }
  catch(err){
    return next(err);
  }
})

userSchema.methods.comparePassword=async function(candidatePassword){
  try{
    return await bcrypt.compare(candidatePassword,this.password);
  }
  catch(err){
    throw err;
  }
}
export default mongoose.model("User",userSchema);