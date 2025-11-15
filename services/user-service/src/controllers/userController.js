const User = require('../models/User')
const bcrypt = require('bcryptjs')
const { generateToken } = require('../utils/tokenUtils')

exports.register = async (req , res) => {
    try{
        const { name , email , password } = req.body

        const userExist = User.findOne ({email})
        if(!userExist) return res.status(400).json({message : "User already exists"})

        const hashed = await bcrypt.hash(password , 10)
        const user = await User.create({name , email , password : hashed})

        res.status(201).json({
            _id: user.id ,
             name: user.name , 
             email: user.email,
             token: generateToken(user._id),
        })
    }catch(error){
        console.error("Register Error:", error.message);
        res.status(500).json({error: error.message })
    }
}

exports.login = async (req , res) => {
    try{
        const {email , password} = req.body

        const user = await User.findOne({email})
       if (!user) return res.status(400).json({message : "User not found"})

       const match = await bcrypt.compare(password , user.password)
       if(!match) return res.status(400).json({message : "invalid credential"})

       const token = generateToken(user._id)
       res.cookie("token", token , {httpOnly : true}).json({token})
    }catch(error){
        console.error("Login Error:", error.message);
        res.status(500).json({error: error.message})
    }
}

exports.getprofile = async (req , res) => {
    try{
        const user = await User.findbyId(req.user.id).select("-password")
        res.json(user)
    }catch(error){
        res.status(500).json({error: error.message})
    }
}