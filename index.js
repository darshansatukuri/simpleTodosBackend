const express  = require("express")


const bodyParser = require("body-parser");
const mongoose = require("mongoose")
const cors = require("cors")



const path = require("path")


const dotEnv = require("dotenv")





const TodoRouter = require("./routes/TodosRouter")
const AuthRouter = require("./routes/AuthRouter")




const app = express()

 app.use(cors())
dotEnv.config()
app.use(bodyParser.json());

mongoose.connect(process.env.MONGODB_URL || process.env.monogodbUrl).then(()=>console.log("database connected")).catch((error)=>console.log(error))


app.use("/auth", AuthRouter)
app.use("/todos",TodoRouter)

app.listen(3000,()=>{
    console.log("Server started at port localhost://3000")
})
