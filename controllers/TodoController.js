const { Todo } = require("../models/Todos")




const addTodo = async(req,res)=>{
    try {
         const{todo}= req.body
         console.log(todo) 
          if (!todo) {
                   return res.status(400).json({message:"todo should not be empty!"})
          } else {
            const newTodo = new Todo({
                todoName:todo
              })
           await newTodo.save()
                 return  res.status(200).json({message:"Todo added successfully",newTodo})
                
                console.log(newTodo)
          }
          
    } catch (error) {
        return res.status(500).json({message:"Internal server error"})
    }
   
}

const deleteTodo = async(req,res)=>{
         
         try{
            const deleteTodo = await  Todo.findByIdAndDelete(req.params.id)
            
            if(!deleteTodo){
                return  res.status(404).json({message:"Todo id is not found"})
            }
            res.status(200).json({message:"Todo deleted success"})
         }catch(error){
              console.log(error)
            return  res.status(500).json("Internal Server Error")

         }
}


const updateTodo = async(req,res)=>{

    try {
        
    const updatedTodo= await Todo.findByIdAndUpdate(req.params.id,{todoName:req.body.todo},{new:true,runValidators:true});
    
    if(!updatedTodo){
            return res.status(404).json({message:"Not update due to id not found"})
        }
       return  res.status(200).json(updatedTodo);
        
    } catch (error) {
         console.log(error)
            return  res.status(500).json("Internal Server Error")
    }
}


const getTodos = async(req,res)=>{
    try {
        const todos = await Todo.find()
        return  res.json(todos)
        return res.status(200).json(todos)
    } catch (error) {
        console.log(error)
            return  res.status(500).json("Internal Server Error")
    }
}



const getTodosById = async(req,res)=>{
    const {id}= req.params;
    try {
        const getTodo = await Todo.findById(id)
        if(!getTodo){
            return res.status(404).json({message:"Not found any Todo Id"})
        }
        return res.status(200).json(getTodo)
        
    } catch (error) {
        
        console.log(error)
            return  res.status(500).json("Internal Server Error")
        
    }
}

module.exports = {addTodo,deleteTodo,updateTodo,getTodos,getTodosById}
