import React, { useState } from "react";
import "./App.css";

import Login from "./components/Login";
import TodoList from "./components/TodoList";

function App() {
  const [user, setUser] = useState("");

  return (
    <div className="container">
      {user ? (
        <TodoList user={user} />
      ) : (
        <Login setUser={setUser} />
      )}
    </div>
  );
}

export default App;