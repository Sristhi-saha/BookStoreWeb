const data = require('../models/auth');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

//register controller

const register = async(req,res)=>{
    try{
        //extract userinformation from frontend
        const {userName,email,password} = req.body;

        //check if the user is already in database
        const checkExistingUser = await data.findOne({$or:[{userName},{email}]});
        if(checkExistingUser){
            return res.status(400).json({
                success:false,
                message:'User is altready exists with this username and email'
            })
        }

        //hash user password
        const salt = await bcrypt.genSalt(10);
        const hasedPassword = await bcrypt.hash(password,salt);

        //create a new user and save in your database
        const newlyCreatedUser = new data({
            userName,
            email,
            password:hasedPassword
        }) 
        //create user Token
        const accessToken = jwt.sign(
            {
                id: newlyCreatedUser._id,
                userName: newlyCreatedUser.userName,
                email: newlyCreatedUser.email
            },
            process.env.JWT_SECRET_KEY,
            {
                expiresIn:"5m"
            }

        );

       await newlyCreatedUser.save();
       

       if(newlyCreatedUser){
        res.status(201).json({
            success:true,
            message:"User registered successfully",
            token:accessToken
         });
       }else{
        res.status(400).json({
            success:false,
            message:"unable to registered user! please try again"
        });
       }


    }catch(e){
        console.log(e);
        res.status(500).json({
            success:false,
            message:e.message
        })
    }
}

const login =  async (req,res)=>{
    try{

        //extract user information from frontend
        const {userName,email,password} = req.body;

        //check atleast one
        if(!email && !userName ){
            return res.status(400).json({
                success:false,
                message:"please Give atleast one"
            })
        }

        //existing user
        const exitsuser = await data.findOne({
            $or : [
                ...(userName?[{userName}]:[]),
                ...(email?[{email}]:[])
            ]
        });

        if(!exitsuser){
            return res.status(400).json({
                success:false,
                message:"User Doesn't exists"
            })
        }

        //if the password is correct or not
        const isPasswordMatch = await bcrypt.compare(password,exitsuser.password)
        if(!isPasswordMatch){
            return res.status(400).json({
                success:false,
                message:"Invalid password"
            })
        }

        //create user Token
        const accessToken = jwt.sign(
            {
                id: exitsuser._id,
                userName: exitsuser.userName,
                email: exitsuser.email
            },
            process.env.JWT_SECRET_KEY,
            {
                expiresIn:"25m"
            }

        );

      res.status(200).json({
      success: true,
      message: "Logged in successful",
      accessToken,
    });

    }catch(e){
        console.log(e);
        res.status(500).json({
            success:false,
            message:e.message
        })
    }
}



module.exports = {register,login}