const mongoose = require("mongoose")


const TodoSchema = mongoose.Schema({
       todoName:{
        type:String
       }
})


const Todo = mongoose.model("Todos",TodoSchema)



module.exports ={Todo}