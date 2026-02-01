import { useState, useEffect } from "react";
import Navbar from "./components/navbar";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [editid, setEditid] = useState(null);

  useEffect(() => {
    let savedtodos = JSON.parse(localStorage.getItem("todos"));
    if (savedtodos) setTodos(savedtodos);
  }, []);

  const savetoLS = () => {
    localStorage.setItem("todos", JSON.stringify(todos));
  };

  const handleedit = (id) => {
    let newtodos = todos.find((item) => item.id === id);
    setTodo(newtodos.todo);
    setEditid(id);
    savetoLS();
  };

  const handledelete = (id) => {
    let newtodos = todos.filter((item) => item.id !== id);
    setTodos(newtodos);
    savetoLS();
  };

  const handleadd = () => {
    if (todo.trim() === "") return;

    if (editid == null) {
      setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }]);
      setTodo("");
    } else {
      let newtodos = todos.map((item) => {
        if (item.id === editid) {
          return { ...item, todo: todo };
        }
        return item;
      });
      setTodos(newtodos);
      setTodo("");
      setEditid(null);
    }
    savetoLS();
  };

  const handlechange = (e) => {
    setTodo(e.target.value);
  };

  const handlecheckbox = (e) => {
    let id = e.target.name;
    let newtodos = todos.map((item) => {
      if (item.id === id) {
        return { ...item, isCompleted: !item.isCompleted };
      }
      return item;
    });
    setTodos(newtodos);
    savetoLS();
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-violet-200 to-purple-300 flex justify-center py-10">
        <div className="bg-white shadow-xl rounded-2xl w-full max-w-2xl p-6">

          <h1 className="text-3xl font-bold text-violet-700 text-center mb-6">
            Todo App
          </h1>

          {/* Add Todo */}
          <div className="flex gap-3 mb-6">
            <input
              onChange={handlechange}
              value={todo}
              type="text"
              placeholder="Enter a new todo..."
              className="flex-grow border border-violet-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-400"
            />
            <button
              onClick={handleadd}
              className="bg-violet-600 text-white px-4 py-2 rounded-lg hover:bg-violet-800 transition"
            >
              {editid ? "Update" : "Add"}
            </button>
          </div>

          <h2 className="text-xl font-semibold text-gray-700 mb-3 ">
            Your Todos
          </h2>

          {/* Todos List */}
          <div className="space-y-3">
            {todos.map((item) => {
              return (
                <div
                  key={item.id}
                  className="flex items-start justify-between bg-violet-50 border border-violet-200 rounded-lg px-4 py-3 shadow-sm "
                >
                  {/* Left Section */}
                  <div className="flex items-start gap-3 flex-1 min-w-0 ">
                    <input
                      name={item.id}
                      onChange={handlecheckbox}
                      type="checkbox"
                      checked={item.isCompleted}
                      className="w-5 h-5 accent-violet-600 mt-1 flex-shrink-0"
                    />

                    {/* TEXT — wrapping fixed here */}
                    <span
                      className={`text-gray-800 break-words whitespace-normal ${
                        item.isCompleted
                          ? "line-through text-gray-400"
                          : ""
                      }`}
                    >
                      {item.todo}
                    </span>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-2 flex-shrink-0 ml-4">
                    <button
                      onClick={() => handleedit(item.id)}
                      className="bg-violet-600 text-white px-3 py-1 rounded-md hover:bg-violet-800 transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handledelete(item.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-700 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </>
  );
}

export default App;
