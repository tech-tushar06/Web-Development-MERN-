// import { useState } from "react";
// import { v4 as uuidv4 } from "uuid";
// import "./TodoList.css";



// export default function TodoList() {
//     let [todos, setTodos] = useState([{ task: "Sample test", id: uuidv4(), isDone: false }]);
//     let [newTodo, setNewTodo] = useState("");

//     function addNewTask() {
//         setTodos([...todos, { task: newTodo, id: uuidv4() }]);
//         setNewTodo("");
//     }

//     function updateTodoValue(event) {
//         setNewTodo(event.target.value);
//     }

//     let deleteTask = (id) => {
//         setTodos(todos.filter((todo) => todo.id !== id));
//     };

//     let markAllDone = () => {
//         setTodos((prevTodos) => {
//             return prevTodos.map((todo) => {
//                 return {
//                     ...todo,
//                     // task: todo.task.toUpperCase(),
//                     isDone: true,
//                 };
//             });
//         });
//     };

//     let markAsDone = (id) => {
//         setTodos((prevTodos) => {
//             return prevTodos.map((todo) => {
//                 if (todo.id === id) {
//                     return {
//                         ...todo,
//                         // task: todo.task.toUpperCase(),
//                         isDone: true,
//                     };
//                 } else {
//                     return todo;
//                 }
//             });
//         });
//     };

//     return (
//         <div>
//             <input placeholder="Add a Tasks" value={newTodo} onChange={updateTodoValue}></input>
//             <br></br>
//             <button onClick={addNewTask}>Add Task!</button>
//             <br></br><br></br><br></br>

//             <h4>Tasks Todo</h4>
//             <ul>
//                 {todos.map((todo) => (
//                     <li key={todo.id} className="todo-item">

//                         <span className={todo.isDone ? "done" : ""}>
//                             {todo.task}
//                         </span>

//                         <div className="actions">
//                             <button
//                                 className="delete-btn"
//                                 onClick={() => deleteTask(todo.id)}
//                             >
//                                 Delete
//                             </button>

//                             <button
//                                 className="done-btn"
//                                 onClick={() => markAsDone(todo.id)}
//                             >
//                                 Done
//                             </button>
//                         </div>

//                     </li>
//                 ))}
//             </ul>
//             <button onClick={markAllDone}>Mark All AS Done</button>
//         </div>
//     );
// }


import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import "./TodoList.css";

export default function TodoList() {

    const [todos, setTodos] = useState([
        {
            task: "Sample Test",
            id: uuidv4(),
            isDone: false,
        },
    ]);

    const [newTodo, setNewTodo] = useState("");

    // Add Task
    const addNewTask = () => {

        if (newTodo.trim() === "") return;

        setTodos([
            ...todos,
            {
                task: newTodo,
                id: uuidv4(),
                isDone: false,
            },
        ]);

        setNewTodo("");
    };

    // Input Change
    const updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    };

    // Delete Task
    const deleteTask = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    // Mark Single Task Done
    const markAsDone = (id) => {
        setTodos((prevTodos) =>
            prevTodos.map((todo) =>
                todo.id === id
                    ? { ...todo, isDone: true }
                    : todo
            )
        );
    };

    // Mark All Done
    const markAllDone = () => {
        setTodos((prevTodos) =>
            prevTodos.map((todo) => ({
                ...todo,
                isDone: true,
            }))
        );
    };

    return (
        <div className="todo-container">

            <h1 className="title">Todo List</h1>

            {/* Input Section */}
            <div className="input-section">

                <input
                    type="text"
                    placeholder="Add a Task"
                    value={newTodo}
                    onChange={updateTodoValue}
                    className="todo-input"
                />

                <button
                    onClick={addNewTask}
                    className="add-btn"
                >
                    Add Task
                </button>

            </div>

            {/* Todo List */}
            <ul className="todo-list">

                {todos.map((todo) => (
                    <li key={todo.id} className="todo-item">

                        <span className={todo.isDone ? "done" : ""}>
                            {todo.task}
                        </span>

                        <div className="actions">

                            <button
                                className="done-btn"
                                onClick={() => markAsDone(todo.id)}
                            >
                                Done
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => deleteTask(todo.id)}
                            >
                                Delete
                            </button>

                        </div>

                    </li>
                ))}

            </ul>

            {/* Bottom Button */}
            <button
                className="mark-all-btn"
                onClick={markAllDone}
            >
                Mark All Done
            </button>

        </div>
    );
}