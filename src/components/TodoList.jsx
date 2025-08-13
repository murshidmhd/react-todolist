import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function TodoList() {
  const [test, setTest] = useState();
  const [tests, setTests] = useState([]);

  function handleAdd() {
    if (test?.trim()) {
      setTests([...tests, test]);
      setTest("");
    }
  }
  function handledlt(indexToRemove) {
    setTests(tests.filter((_, ind) => ind !== indexToRemove));
  }

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
           MURSHID To Do App
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>
      </nav>
      <div className="input-group mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Enter a task"
          value={test}
          onChange={(e) => setTest(e.target.value)}
        />
        <button className="btn btn-primary" onClick={handleAdd}>
          Add Task
        </button>
      </div>
        <ul className="list-group">
          {tests.map((item, index) => (
            <li
              key={index}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {item}
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handledlt(index)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

    </>
  );
}

export default TodoList;
