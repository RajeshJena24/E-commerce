import express from 'express'
import User from '../models/User.js';
import { compare, genSalt, hash } from 'bcrypt';
import { generateToken } from '../models/utils.js';



export const createUser =  async (req,res) => {
    const {name , email, role, password} = req.body;

    try {
        if(!name || !email || !password) {
            return res.status(400).json({message:"Please fill all Fields"})
        }
        if(password.length<6) {
            return res.status(400).json({message:"Please enter the password with atleast 6 characters"})
        }

        const exsist = await User.findOne({email});
        if(exsist) {
            return res.status(400).json({message:"Email already exist"})
        }

        const salt = await genSalt(10);

        const hashedPassword = await hash(password,salt);

        const newUser = new User({
            name,
            email,
            role,
            password:hashedPassword
        })
        await newUser.save();
        generateToken(newUser._id,newUser.email, res)
        res.status(200).json({
            id:newUser._id,
            name:newUser.name,
            email:newUser.email,
            role:newUser.role
        })
    }
    catch(error) {
        res.status(500).json({message:"Internal Error Ocurred"})
        console.log(`Error:${error.message}`)
    }
}

export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) {
      return res.status(400).json({ message: "Enter all credentials" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "wrong credentials" });
    }

    const passwordCheck = await compare(password, user.password);
    if (!passwordCheck) {
      return res.status(400).json({ message: "wrong credentials" });
    }

    // ✅ Generate token and set cookie
    const token = generateToken(user._id, user.email, res);

    // ✅ Include token in response body as well
    res.status(200).json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token // send token back to frontend for axios auth headers
    });
  } catch (error) {
    res.status(500).json({ message: "Internal error occurred" });
    console.log("Error:", error);
  }
};



export const logoutUser = async (req,res) => {
    try {
        res.clearCookie("jwt", {
            httpOnly:true,
            secure:false,
            sameSite:"Lax"
        }),
        res.status(200).json({message:"Logput successfully"})
    }
    catch(error) {
        res.status(500).json({message:"Internal Server Error"})
    }
}