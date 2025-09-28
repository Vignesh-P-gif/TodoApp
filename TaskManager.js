import React, { useState } from "react";
import "./todo.css";

function TaskManager() {
  const [formData, setFormData] = useState({
    title: "",
    importance: "Medium",
    start: "",
    end: ""
  });
  const [taskList, setTaskList] = useState([]);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const saveTask = () => {
    if (formData.title === "" || formData.start === "" || formData.end === "") {
      alert("All fields are required!");
      return;
    }
    setTaskList([
      ...taskList,
      { ...formData, currentStatus: "In Progress" }
    ]);
    setFormData({ title: "", importance: "Medium", start: "", end: "" });
  };
  const removeTask = (idx) => {
    setTaskList(taskList.filter((_, i) => i !== idx));
  };
  const updateTask = (idx) => {
    const t = taskList[idx];
    setFormData({
      title: t.title,
      importance: t.importance,
      start: t.start,
      end: t.end
    });
    removeTask(idx); 
  };
  return (
    <div className="container">
      <h2>Task Manager</h2>
      <div className="form">
        <input
          type="text"
          name="title"
          placeholder="Enter task title"
          value={formData.title}
          onChange={handleChange}
        />
        <select
          name="importance"
          value={formData.importance}
          onChange={handleChange}
        >
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Low">Low</option>
        </select>
        <input
          type="date"
          name="start"
          value={formData.start}
          onChange={handleChange}
        />
        <input
          type="date"
          name="end"
          value={formData.end}
          onChange={handleChange}
        />
      </div>
      <button onClick={saveTask}>Add Task</button>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Start</th>
            <th>Due</th>
            <th>Importance</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {taskList.length === 0 ? (
            <tr>
              <td colSpan="6">No tasks added yet</td>
            </tr>
          ) : (
            taskList.map((item, index) => (
              <tr key={index}>
                <td>{item.title}</td>
                <td>{item.start}</td>
                <td>{item.end}</td>
                <td>
                  {item.importance === "High" ? (
                    <span className="priority-high">High</span>
                  ) : item.importance === "Medium" ? (
                    <span className="priority-medium">Medium</span>
                  ) : (
                    <span className="priority-low">Low</span>
                  )}
                </td>
                <td>
                  <span className="status">{item.currentStatus}</span>
                </td>
                <td>
                  <button
                    className="action-btn edit-btn"
                    onClick={() => updateTask(index)}
                  >
                    Edit
                  </button>
                  <button
                    className="action-btn delete-btn"
                    onClick={() => removeTask(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
export default TaskManager;
