import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function TodoList() {
    let [todos, setTodos] = useState([{ task: "sample-task", id: uuidv4(), isDone: false }]);
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () => {
        setTodos((prevTodos) =>{
            return [...prevTodos, { task: newTodo, id: uuidv4(), isDone: false }];
        });
        setNewTodo("");
    };

    let updateTodoValue = (event) => {
        setNewTodo(event.target.value);
    };

    let deleteTodo = (id) => {
        setTodos((prevTodos) => todos.filter((prevTodos) => prevTodos.id != id));
    };

    let upperCaseAll = () => {
        setTodos((prevTodos) =>     
            prevTodos.map((todo) => {
                return {
                    ...todo,
                    task: todo.task.toUpperCase(),
                };
            })
        );
    };

    let markAsDone = (id) => {
        setTodos((prevTodos) =>   
            prevTodos.map((todo) => {
                if (todo.id == id) {
                return {
                    ...todo,
                    isDone: true,
                };
            } else {
                return todo;
            }
            })
        );
    };

    return (
        <div className="todo-container">
            <h2>📌 TODO WEB 📌</h2>
            <hr></hr>
            <br></br>
            <input className="todo-input" placeholder="add a task" 
            value={newTodo}
            onChange={updateTodoValue}
            ></input>
            <br></br>
            <br></br>
            <button className="todo-btn" onClick={addNewTask}>Add Task</button>
            <br></br>
            <br></br>
            <br></br>

            <hr></hr>
            <h3>📝 Tasks Todo 📝</h3>
            <ul className="todo-list">
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <span style={todo.isDone ? { textDecorationLine: "line-through" } : {}}>
                        {todo.task}
                        </span>
                        &nbsp;&nbsp;&nbsp;
                        <button className="todo-btn delete-btn" onClick={() => deleteTodo(todo.id)}>🗑️ Delete</button>
                        <button className="todo-btn delete-btn" onClick={() => markAsDone(todo.id)}>✔️ MarkAsDone</button>
                </li>
                ))}
            </ul>
            <br></br>
            <button className="todo-btn" onClick={upperCaseAll}>⬆️UpperCase All</button>
        </div>
    );
}