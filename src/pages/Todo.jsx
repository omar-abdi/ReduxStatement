import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { AddTodo , deleteTodo } from '../Redux/api/Userslice';
function Todo() {
  const dispatch = useDispatch();
  const Todo = useSelector((state) => state.todo.Todo);

  const [task, setTask] = useState("");

  const Change = (e) => {
    setTask(e.target.value);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if(task.trim() === "") return;
    dispatch(AddTodo(task));
    setTask("");
  }
  

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" value={task} onChange={Change} />
        <button type='submit'>Add</button>
      </form>

      <ul>
        {Todo.map((todo) => (
          <li key={todo.id}>
            {todo.text} 
            <button onClick={() => dispatch(deleteTodo(todo.id))}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Todo;