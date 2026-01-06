const express = require("express");
const jwt = require("jsonwebtoken");
const { UserModel, TodoModel } = require("./models");
const {middleware} = require("./middleware");

const app = express();
app.use(express.json());

app.post("/signup", async (req, res) => {
    const {email, password} = req.body;
    let user = await UserModel.create({
        email,
        password
    })    

    res.json({
        id: user._id,
        message: "You have signed up"
    })
})

app.post("/signin", async (req, res) => {
    const {email, password} = req.body;
    let user = await UserModel.findOne({
        email,
        password
    })    

    if (!user) {
        res.status(403).json({
            message: "Incorrect credentials"
        })
        return;
    }

    const token = jwt.sign({
        userId: user._id
    }, "123random")

    res.json({
        token: token,
        message: "You have signed up"
    })
})

app.post("/todo", middleware, async (req, res) => {
    const {title, description} = req.body;
    const todo = await TodoModel.create({
        title: title,
        description: description
    })

    res.json({
        id: todo._id,
        message: "Todo created"
    })
})

app.delete("/todo/:todoId", middleware, async (req, res) => {
    const {todoId} = req.params.todoId;
    await TodoModel.delete({
        _id: todoId
    })
    res.json({
        message: "Deleted todo"
    })
})

app.get("/todos", middleware, async (req, res) => {
    const todos = await TodoModel.findOne({
        userId: req.userId,
    })
    res.json({
        todos
    })
})

app.listen(3000);