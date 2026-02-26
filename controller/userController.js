import User from '../model/userModel.js';

export const create=async(req,res)=>{
  try{
    const newUser=new User(req.body);
    const {email}=newUser;
    const userExist=await User.findOne({email});
    if(userExist){
      return res.status(400).json({message:"User already exists"});
    }
    const savedData=await newUser.save();
    res.status(200).json(savedData);
  }
  catch(err){
    res.status(500).json({message:err.message});
  }
}

export const getAllUsers=async(req,res)=>{
  try{
    const userData=await User.find();
    if (!userData || userData.length===0){
      return res.status(404).json({message:"User data not found"});
    }
    res.status(200).json(userData);
  }
  catch(err){
    res.status(500).json({message:err.message});
  }
}

export const getUserById=async(req,res)=>{
  try{
    const id=req.params.id;
    const userData=await User.findById(id);
    if(!userData){
      return res.status(404).json({mess:"user not found"});
    }
    res.status(200).json(userData);
  }
  catch(err){
    res.status(500).json({message:err.message});
  }
}

export const updateUser=async(req,res)=>{
  try{
    const id=req.params.id;
    const userData=await User.findById(id);
    if(!userData){
      return res.status(404).json({mess:"User not found"});
    }
    const updatedUser=await User.findByIdAndUpdate(id,req.body,{
      new:true,
    })
    res.status(200).json({mess:"user updated Successfully"});
  }
  catch(err){
    res.status(500).json({message:err.message});
  }
}

export const deleteUser=async(req,res)=>{
  try{
    const id=req.params.id;
    const userData=await User.findById(id);
    if(!userData){
      return res.status(404).json({mess:"User not found"});
    }
    await User.findByIdAndDelete(id);
    res.status(200).json({message:"User deleted successfully"});
  }
  catch(err){
    res.status(500).json({message:err.message});
  }
}