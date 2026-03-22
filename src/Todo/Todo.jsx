import {useState} from 'react';

function Todo(){
    const [todo,setTodo] = useState("");
    const[list,setList]= useState([]);
    return (<div>
        <input value={text} onChange={(e)=>setText(e.target.value)} />
        <button onClick={()=>{
            const newTodo = {
                id:Date.now(),
                text:text,
                completed:false
            };
            setTodo([...todo,newTodo]);
            setText("");
        }}>Add Task</button>
        <ul>
            {todo.map((todos)=>{
                <li key="todos.id">
                    {todos.text}
                </li>
            })}
        </ul>
    </div>);
}
export default Todo
