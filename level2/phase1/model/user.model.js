

import mongoose from "mongoose";


const userSchema = new mongoose.Schema({


    firstName:{
        type:String,
        minLength:2,
        maxLength:50,
        required:true
    },
    lastName:{
        type:String,
        minLength:2,
        maxLength:50,
        required:true
    },
    email:{
        type:String,
        unique:true,
        required:true,

    },
    password:{
        type:String,
        required:true
    }

} , {timestamps:true})


const userModel =mongoose.model("user" , userSchema)

export default userModel