import todos from "../Model/todoModel.js"

const getAllTodos = (req, res) => {
    res.status(200).json(todos);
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

    // 1. Find the direct object reference in the array
    const todoToUpdate = todos.find((todo) => todo.id === Number(id));

    // 2. Handle item not found early
    if (!todoToUpdate) {
        return res.status(404).json({ message: "Todo item not found" });
    }

    // 3. Mutate only the properties that were provided in req.body
    if (data !== undefined) todoToUpdate.data = data;
    if (done !== undefined) todoToUpdate.done = done;
    if (priority !== undefined) todoToUpdate.priority = priority;
    if (createdAt !== undefined) todoToUpdate.createdAt = createdAt;

    // 4. Send successful response
    res.status(200).json({ message: "Todo updated successfully", updatedTodo: todoToUpdate });
};



export { addTodos, deleteTodo, getAllTodos, getTodosById, updateTodo }