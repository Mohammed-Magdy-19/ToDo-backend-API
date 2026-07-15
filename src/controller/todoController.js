import todos from "../Model/todoModel.js"
import { MongoClient, ObjectId } from "mongodb";
import dotenv from "dotenv";
dotenv.config();
const MONGO_DB_URL = process.env.MONGO_DB_URL;
const client = new MongoClient(MONGO_DB_URL);
await client.connect();
const db = client.db("ToDo");
const Users = db.collection("items");

const getAllTodos = async (req, res) => {
    const users = await Users.find({}).toArray();
    res.status(200).json(users);
}


const getTodosById = (req, res) => {
    const { id } = req.params;
    res.status(200).json(todos.find((todo) => todo.id === Number(id)));
}


const addTodos = (req, res) => {
    const { id, data, done, priority, createdAt } = req.body;

    if (!data || !done || !priority) {
        return res.status(400).json({ error: "All cells are required" })
    }

    const newId = todos.length > 0 ? todos[todos.length - 1].id + 1 : 1;

    const now = new Date();
    // Formats the live current time matching your exact style
    const formattedNow = now.toString().slice(4, 33);

    const newTodo = {
        id: newId,
        data,
        done: Boolean(done),
        priority,
        createdAt: formattedNow,
    }

    todos.push(newTodo);

    return res.status(201).json({
        message: "Todo is added successfully",
        todo: newTodo
    })
}


const deleteTodo = (req, res) => {
    if (todos.length != 0) {
        const { id } = req.params;
        res.status(200).json(todos.filter((todo) => todo.id !== Number(id)));
    }
    else {
        res.status(400).json({ error: "Can not delete from empty ToDo items" })
    }
}


const updateTodo = (req, res) => {
    const { id } = req.params;
    const { data, done, priority, createdAt } = req.body;

    // Check if body is completely empty
    if (data === undefined && done === undefined && priority === undefined && createdAt === undefined) {
        return res.status(204).json({ message: "There is no content to update the database" });
    }

    const todoToUpdate = todos.find((todo) => todo.id === Number(id));

    if (!todoToUpdate) {
        return res.status(404).json({ message: "Todo item not found" });
    }

    if (data !== undefined) todoToUpdate.data = data;
    if (done !== undefined) todoToUpdate.done = done;
    if (priority !== undefined) todoToUpdate.priority = priority;
    if (createdAt !== undefined) todoToUpdate.createdAt = createdAt;

    res.status(200).json({ message: "Todo updated successfully", updatedTodo: todoToUpdate });
};

export { addTodos, deleteTodo, getAllTodos, getTodosById, updateTodo }