const mongoose = require('mongoose');
mongoose.connect("mongodb://localhost:27017/todo-app")
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
});

const todosSchema = new mongoose.Schema({
    title: String,
    description: String,
    completed: Boolean,
    userId: {type: mongoose.Schema.Types.ObjectId, ref: 'User'},
});

const UserModel = mongoose.model('User', userSchema);
const TodoModel = mongoose.model('Todo', todosSchema);

module.exports = { 
    UserModel: UserModel,
    TodoModel: TodoModel
};
