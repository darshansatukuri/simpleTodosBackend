
const TodoController = require("../controllers/TodoController")
const express = require("express")

const router = express.Router()



router.post("/add",TodoController.addTodo)

router.delete("/delete/:id",TodoController.deleteTodo)


router.put("/update/:id",TodoController.updateTodo)

router.get("/get-todos",TodoController.getTodos)

router.get("/get-todo/:id",TodoController.getTodosById)





module.exports=router