const { registerValidation, loginValidation } = require("../helper/Validation");
const userModel = require("../models/User");
const jwt = require("jsonwebtoken")
const bcryptjs = require("bcryptjs")

const login = async (req, res) => {
  try {
    loginValidation(req);
    const { email, password } =req.body;

    const userExist = await userModel.findOne({ email });
  
    if (!userExist) {
      throw new Error("user not exist");
    }
    
       const comparepassword  =  await bcryptjs.compare(password, userExist.password)
       if(!comparepassword){
        throw new Error("password Invalid")
       }

  const token =  jwt.sign(userExist.toObject(),'apikey')

    
    // if(userExist && !password){
    //   throw new Error ("user Not exist")
    // }
  
    return res.status(200).json({status: true, message: "user login successfully", data :{token} });

  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

const register = async (req, res) => {
  try {
    registerValidation(req);
    const { name, email, password } = req.body;
    const userExist = await userModel.findOne({ email });
    if (userExist) {
      throw new Error("user already exist");
    }
    const hashpassword =  await bcryptjs.hash(password,10)

    const user = new userModel({
      name,
      email,
      password : hashpassword,
    });
    user.save();
    if (!user) {
      throw new Error("user not created");
    }
  
    return res.json({status: true,message: "user register successfully"});
  } catch (error) {
    return res.json({ status: false, message: error.message });
  }
};

module.exports = Authcontroller = {
  register,
  login
};
