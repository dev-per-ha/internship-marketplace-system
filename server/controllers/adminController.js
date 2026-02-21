const User2 = require("../models/User");

exports.pendingUsers = async (req,res)=>{
  const users = await User2.find({status:"pending"});
  res.json(users);
};

exports.approveUser = async (req,res)=>{
  await User2.findByIdAndUpdate(req.params.id,{status:"approved"});
  res.json("User approved");
};

exports.rejectUser = async (req,res)=>{
  await User2.findByIdAndUpdate(req.params.id,{status:"rejected"});
  res.json("User rejected");
};
