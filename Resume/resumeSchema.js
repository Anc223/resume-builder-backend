const { type } = require("express/lib/response")
const mongoose=require("mongoose")
const userschema = new mongoose.Schema({
    name:{type:String,
        required:true
    },
    email:{type:String,
        required:true,
        unique:true
        
    },
    contact:{type:String,
        required:true
    },
    address:{type:String,
        required:true
    },
    degree:{type:String,
        required:true
    },
    institution:{type:String,
        required:true
    },
    cgpa:{type:String,
        required:true
    },
    companyname:{type:String,
        required:true
    },
    position:{type:String,
        required:true
    },
    duration:{type:String,
        required:true
    },
    skills:{type:String,
        required:true,
    },
    languages:{type:String,
        required:true,
    },
})
module.exports=new mongoose.model("user",userschema)