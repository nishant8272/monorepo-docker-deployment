import express from "express";
import { prismaClient } from "db/client";

const app = express();

app.use(express.json());

app.get("/users", (req, res) => {
  prismaClient.user.findMany()
    .then(users => {
      res.json(users);
    })
    .catch(err => {
      res.status(500).json({ error: err.message });
    });
})

app.post("/user", (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    res.status(400).json({ error: "Username and password are required" });
    return
  }

  prismaClient.user.create({
    data: {
      username,
      password
    }
  })
    .then(user => {
      res.status(201).json(user);
    })
    .catch(err => {
      res.status(500).json({ error: err.message });
    });
})

app.post("/todo",async(req,res)=>{
    const { task, userID } = req.body;
    if(!task || !userID){
        res.status(400).json({ error: "Task and userID are required" });
        return
    }
    const user = await prismaClient.user.findUnique({
        where: {
            id: userID
        }
    })
    if(!user){
        res.status(400).json({ error: "User not found" });
        return
    }
    await prismaClient.todo.create({
        data: {
            task,
            userID
        }
    })
    res.status(201).json({ message: "Task added successfully",
        task : task,
     });
})

app.get("/todo",async(req,res)=>{
    const { userID } = req.query;
    if(!userID){
        res.status(400).json({ error: "userID is required" });
        return
    }
    const user = await prismaClient.user.findUnique({
        where: {
            id:  String(userID)
        }
    })
    if(!user){
        res.status(400).json({ error: "User not found" });
        return
    }
    const todos = await prismaClient.todo.findMany({
        where: {
            userID: String(userID)
        }
    })
    res.status(200).json({ message: "Todos fetched successfully",
        todos : todos,
     });
})  

app.get("/", (req, res) => {
  res.send("Backend is running");
});
app.listen(8080);