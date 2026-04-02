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
    <div className='  bg-blue-200 max-w-xl mx-auto  h-min-screen ' >
      <form onSubmit={handleSubmit}  className=' w-full items-center   text-2xl ml-20'>
        <input type="text" value={task} onChange={Change} className='bg-white p-2 rounded-lg shadow-lg mt-20 ' />
        <button type='submit' className='bg-blue-700 rounded-lg p-2 shadow-md text-xl '>Add</button>
      </form>

      <ul className='space-y-3'>
        {Todo.map((todo) => (
         <div className='flex items-center justify-between p-2 border-b'>
             <li key={todo.id} className=' bg-white w-90 p-2 rounded-lg shadow-lg'>
            {todo.text} 
         
          </li>
             <button onClick={() => dispatch(deleteTodo(todo.id))} className='   bg-blue-700 rounded-lg p-2 shadow-md text-xl hover:scale-110 transition-transform'>❌</button>
         </div>
        ))}
      </ul>
    </div>
  );
}

export default Todo;