const express = require("express");
const app = express();

const cors = require("cors");
app.use(cors());
app.use(express.json());

const todoRoutes = require("./routes/todo-route");
app.use("/", todoRoutes);

app.listen(3000, () => {
    console.log("connection done");
})




// app.get("/",(req, res)=>{
//     res.send("hi")
// })