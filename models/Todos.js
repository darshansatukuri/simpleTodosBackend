const mongoose = require("mongoose")


const TodoSchema = mongoose.Schema({
       todoName:{
        type:String,
        required: true,
        trim: true
       },
       user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
       }
}, { timestamps: true })


const Todo = mongoose.model("Todos",TodoSchema)



module.exports ={Todo}
