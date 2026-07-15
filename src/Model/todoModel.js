import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();
const MONGO_DB_URL = process.env.MONGO_DB_URL;
const client = new MongoClient(MONGO_DB_URL);
await client.connect();
const db = client.db("ToDo");
const Items = db.collection("items");

export default Items;