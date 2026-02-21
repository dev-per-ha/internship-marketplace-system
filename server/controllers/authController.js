const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt2 = require("jsonwebtoken");

exports.register = async (req,res)=>{
  try{
    const {role,name,email,password,faydaId,region} = req.body;

    const exist = await User.findOne({email});
    if(exist) return res.status(400).json("Email already used");

    const hash = await bcrypt.hash(password,10);

    await User.create({
      role,
      name,
      email,
      password: hash,
      faydaId,
      region,
      licencePdf: req.file?.path
    });

    res.json("Registered. Waiting admin approval");
  }catch(err){
    res.status(500).json(err.message);
  }
};

exports.login = async (req,res)=>{
  const {email,password} = req.body;

  const user = await User.findOne({email});
  if(!user) return res.status(400).json("User not found");

  if(user.status === "pending")
    return res.status(403).json("Your account is pending admin approval");

  if(user.status === "rejected")
    return res.status(403).json("Your account was rejected by admin");

  const ok = await bcrypt.compare(password,user.password);
  if(!ok) return res.status(400).json("Wrong password");

  const token = jwt2.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:"7d"});

  res.json({token,role:user.role});
};

