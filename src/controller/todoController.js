import Items from "../Model/todoModel.js";
import { ObjectId } from "mongodb"

const getAllTodos = async (req, res) => {
    try {
        const items = await Items.find({}).toArray();
        if (items) {
            return res.status(200).json(items);
        }
        return res.status(404).json({ message: "There is no content" })
    }
    catch (error) {
        return res.status(500).json({ error: "Server error", message: error.message });
    }
}


const getTodosById = async (req, res) => {
    try {
        const { id } = req.params;
        const item = await Items.findOne({ _id: new ObjectId(id) });
        if (item) {
            return res.status(200).json(item);
        }
        res.status(404).json({ error: "Item doesn't found" })
    } catch (error) {
        return res.status(500).json({ error: "Server error", message: error.message });
    }
}


const addTodos = async (req, res) => {
    try {
        const { data, done, priority, createdAt } = req.body;

        if (!data || !done || !priority) {
            return res.status(400).json({ error: "All cells are required" })
        }

        const now = new Date();
        const formattedNow = now.toString().slice(4, 33); // Formats the live current time matching your exact style

        const newItem = await Items.insertOne({ data, done, priority, createdAt: formattedNow });

        return res.status(201).json({ message: "Todo is added successfully", newItem })
    } catch (error) {
        return res.status(500).json({ error: "Server error", message: error.message });
    }
}


const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedItem = await Items.deleteOne({ _id: new ObjectId(id) });
        if (deletedItem.deletedCount === 0) {
            res.status(400).json({ error: "Can not delete from empty ToDo items" });
        }
        else {
            res.status(200).json({ message: "Item is deleted successfully", deletedItem });
        }
    } catch (error) {
        return res.status(500).json({ error: "Server error", message: error.message });
    }
}


const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ message: "No update data provided" });
        }

        const updatedItem = await Items.updateOne({ _id: new ObjectId(id) }, { $set: { ...req.body } });
        if (updatedItem) {
            return res.status(200).json({ message: "Todo updated successfully", updatedItem });
        }
        else {
            return res.status(404).json({ error: "Todo not found" });
        }
    } catch (error) {
        return res.status(500).json({ error: "Server error", message: error.message });
    }
};

export { addTodos, deleteTodo, getAllTodos, getTodosById, updateTodo }