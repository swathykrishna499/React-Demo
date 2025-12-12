    import React, { useState } from 'react'
    
    const TodoList = () => {
        const [task, setTask] =useState<string>("");
        const[todos, setTodos]=useState<string[]>([]);
        const[editIndex, setEditIndex]=useState<number | null>(null);

        const handlechange = () =>{
             if(task.trim()==="")return;

        if(editIndex !== null){
          const updated=[...todos];
          updated[editIndex]=task;
          setTodos(updated);
           setEditIndex(null);   // RESET to ADD MODE
           setTask(""); 
        }else{
              setTodos([...todos, task]); 
            setTask("");
        }
        }
       
      
        const handleEdit=(index:number) =>{
          setTask(todos[index]);
          setEditIndex(index);
        }

        const handleDelete = (index:number) => {
        const newTodos = todos.filter((_, i) => i !== index);
        setTodos(newTodos);
        };
      return (
       <div 
        style={{
        padding: "30px",
        maxWidth: "380px",
        margin: "40px auto",
        border: "1px solid #ddd",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        fontFamily: "Arial",
      }}>
      <h3 style={{ color: "green" }}>Todo List</h3>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
    <button onClick={handlechange}>{editIndex === null? "Add" : "Update"}</button>
    <ul>
        {todos.map((t, index) => (
          <li key={index}>
            {t}
            <button
            onClick={()=>handleEdit(index)}
            style={{marginLeft:"10px",background:"red"}}>
              Edit 
            </button>
            <button onClick={() => handleDelete(index)}>❌</button>
          </li>

        ))}
      </ul>
    </div>
    
  );
}
    
    
    export default TodoList
    