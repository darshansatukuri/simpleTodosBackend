const mongoose = require("mongoose")

const TodoSchema = mongoose.Schema({
  todoName: {
    type: String,
    required: true,
    trim: true
  }
}, { timestamps: true })

const Todo = mongoose.model("Todos", TodoSchema)

module.exports = { Todo }
