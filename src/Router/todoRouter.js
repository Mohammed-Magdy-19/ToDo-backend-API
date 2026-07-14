import express from "express"
import { getAllTodos, getTodosById, addTodos, deleteTodo, updateTodo } from "../controller/todoController.js"

const route = express.Router()

route.get("/", getAllTodos);
route.get("/:id", getTodosById);
route.post("/", addTodos);
route.delete("/:id", deleteTodo);
route.put("/:id", updateTodo)

export default route;