import { useEffect, useState } from "react";
import {
  getTodos,
  createTodo,
  deleteTodo,
} from "../services/todoService";

import "./Dashboard.css";

function Dashboard() {
  const [todos, setTodos] = useState([]);

  const [search, setSearch] = useState("");

  const [todo, setTodo] = useState({
    title: "",
    description: "",
    priority: "LOW",
    status: "PENDING",
    dueDate: "",
  });

  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    try {
      const response = await getTodos();
      setTodos(response.data);
    } catch (error) {
      console.error(error);
      alert("Unable to load todos");
    }
  };

  const handleChange = (e) => {
    setTodo({
      ...todo,
      [e.target.name]: e.target.value,
    });
  };

  const addTodo = async () => {
    if (!todo.title.trim()) {
      alert("Please enter a title");
      return;
    }

    try {
      await createTodo(todo);

      setTodo({
        title: "",
        description: "",
        priority: "LOW",
        status: "PENDING",
        dueDate: "",
      });

      loadTodos();
    } catch (error) {
      console.error(error);
      alert("Failed to save todo");
    }
  };

  const removeTodo = async (id) => {
    if (!window.confirm("Delete this Todo?")) return;

    try {
      await deleteTodo(id);
      loadTodos();
    } catch (error) {
      console.error(error);
    }
  };

  const filteredTodos = todos.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">📝 Todo Management System</h1>

      <div className="form">
        <h2>Add New Todo</h2>

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={todo.title}
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={todo.description}
          onChange={handleChange}
        />

        <select
          name="priority"
          value={todo.priority}
          onChange={handleChange}
        >
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>

        <select
          name="status"
          value={todo.status}
          onChange={handleChange}
        >
          <option value="PENDING">PENDING</option>
          <option value="COMPLETED">COMPLETED</option>
        </select>

        <input
          type="date"
          name="dueDate"
          value={todo.dueDate}
          onChange={handleChange}
        />

        <button className="addBtn" onClick={addTodo}>
          Add Todo
        </button>
      </div>

      <input
        type="text"
        placeholder="🔍 Search Todo..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      <div
        style={{
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        <div className="statCard">
          <h2>{todos.length}</h2>
          <p>Total Todos</p>
        </div>

        <div className="statCard">
          <h2>{todos.filter((t) => t.status === "PENDING").length}</h2>
          <p>Pending</p>
        </div>

        <div className="statCard">
          <h2>{todos.filter((t) => t.status === "COMPLETED").length}</h2>
          <p>Completed</p>
        </div>
      </div>

      <div className="cards">
        {filteredTodos.length === 0 ? (
          <h2>No Todos Found</h2>
        ) : (
          filteredTodos.map((item) => (
            <div className="card" key={item.id}>
              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <p>
                <strong>Due Date:</strong> {item.dueDate}
              </p>

              <span
                className={`badge ${
                  item.priority === "HIGH"
                    ? "high"
                    : item.priority === "MEDIUM"
                    ? "medium"
                    : "low"
                }`}
              >
                {item.priority}
              </span>

              <br />
              <br />

              <span className="badge status">{item.status}</span>

              <button
                className="deleteBtn"
                onClick={() => removeTodo(item.id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;