// todo.js

let todos = [
    {
        id: 1,
        data: "Buy groceries for the week",
        done: false,
        priority: "high",
        createdAt: new Date("2026-07-14T10:00:00")
    },
    {
        id: 2,
        data: "Finish the JavaScript project documentation",
        done: true,
        priority: "medium",
        createdAt: new Date("2026-07-13T15:30:00")
    },
    {
        id: 3,
        data: "Book dentist appointment",
        done: false,
        priority: "low",
        createdAt: new Date("2026-07-14T09:15:00")
    }
];

// Exporting the array so it can be used in other files
export default todos;
