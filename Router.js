const express=require('express')
const Router=express.Router()

const resumeController=require("./Resume/resumeController")

Router.post("/userdata",resumeController.userdata)
Router.get("/viewresume",resumeController.viewresume)
Router.post("/viewresumebyid/:id",resumeController.viewresbyId)
Router.put("/updateresume/:id",resumeController.updtresume)




module.exports=Router