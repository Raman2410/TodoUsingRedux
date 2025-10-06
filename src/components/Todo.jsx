import React from 'react'
import { useSelector } from 'react-redux';
import AddFrom from './AddFrom';


const Todo = () => {
     const todo = useSelector((state)=>state.todo.todos);
    console.log(todo)
  return (
    <div>
        <AddFrom/>
        <h2>Todos</h2>
        <ul>
            {
                todo.map((todo)=> (<li key={todo.id}>{todo.task}</li>))
            }
        </ul>
    </div>
  )
}

export default Todo;