const { Todo } = require("../models/Todos")

const addTodo = async (req, res) => {
  try {
    const { todo } = req.body

    if (typeof todo !== "string" || !todo.trim()) {
      return res.status(400).json({ message: "todo should not be empty!" })
    }

    const newTodo = new Todo({
      todoName: todo.trim()
    })

    await newTodo.save()
    return res.status(200).json({ message: "Todo added successfully", newTodo })
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" })
  }
}

const deleteTodo = async (req, res) => {
  try {
    const deleteTodo = await Todo.findOneAndDelete({ _id: req.params.id })

    if (!deleteTodo) {
      return res.status(404).json({ message: "Todo id is not found" })
    }

    return res.status(200).json({ message: "Todo deleted success" })
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" })
  }
}

const updateTodo = async (req, res) => {
  try {
    if (typeof req.body.todo !== "string" || !req.body.todo.trim()) {
      return res.status(400).json({ message: "todo should not be empty!" })
    }

    const updatedTodo = await Todo.findOneAndUpdate(
      { _id: req.params.id },
      { todoName: req.body.todo.trim() },
      { new: true, runValidators: true }
    )

    if (!updatedTodo) {
      return res.status(404).json({ message: "Not update due to id not found" })
    }

    return res.status(200).json(updatedTodo)
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" })
  }
}

const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find()
    return res.status(200).json(todos)
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" })
  }
}

const getTodosById = async (req, res) => {
  const { id } = req.params

  try {
    const getTodo = await Todo.findOne({ _id: id })

    if (!getTodo) {
      return res.status(404).json({ message: "Not found any Todo Id" })
    }

    return res.status(200).json(getTodo)
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" })
  }
}

module.exports = { addTodo, deleteTodo, updateTodo, getTodos, getTodosById }
