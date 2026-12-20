import { useState , useEffect} from "react";
import "./App.css";

function App(){

  const[task,setTask] = useState("");
  const [tasks,setTasks] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("tasks") || "[]");
      return Array.isArray(saved) ? saved.filter(t => t && typeof t.text === "string" && typeof t.completed === "boolean") : [];
    } catch { return []; }
  });
  const [filter,setFilter] = useState("all");
  const completedTasks = tasks.filter(task=>task.completed).length;
  const [editingId,setEdingId] = useState(null);
  const [editText,setEditText] = useState("");


  

  useEffect(()=>{
    try { localStorage.setItem("tasks", JSON.stringify(tasks)); } catch (error) { console.warn("Unable to save tasks", error); }
  },[tasks]);

  function addTask(){

    if(!task.trim()) return;

    const newTask = {
      id:Date.now(),
      text:task.trim(),
      completed:false
    };

    setTasks([...tasks,newTask]);

    setTask("");
  }

  function toogleTask(id){
    setTasks(tasks.map(
      task=>task.id===id ? {...task,completed:!task.completed} : task
    ));
  }

  function deleteTask(id){
    setTasks(tasks.filter(task=>task.id !==id));
  }

  const filteredTasks = tasks.filter(
    task=>{
      if(filter==="active"){
        return !task.completed;
      }

      if(filter==="completed"){
        return task.completed;
      }

      return true;
    }
  );

  function startEdit(task){
    setEdingId(task.id);
    setEditText(task.text);
  }

  function saveEdit(id){
    if (!editText.trim()) return;

    setTasks(tasks.map(task=>task.id===id?
      {...task,text:editText.trim()} : task
    ));

    setEdingId(null);
    setEditText("");
  }

  function clearCompleted(){
    setTasks(
      tasks.filter(task=>!task.completed)
    );
  }


  return(
    <div className="container">
      <h1>Task Manager</h1>

      <p>Completed:{completedTasks} / {tasks.length}</p>      

      <input type="text" value={task} placeholder="Enter a task" onChange={(e)=>setTask(e.target.value)}
      onKeyDown={(e)=>{
        if(e.key==="Enter") addTask();
      }} />

      <button onClick={addTask}>Add</button>

      <div>

        <button onClick={()=>setFilter("all")}>All</button>

        <button onClick={()=>setFilter("active")}>Active</button>

        <button onClick={()=>setFilter("completed")}>Completed</button>

        <button onClick={clearCompleted}>Clear Completed</button>

      </div>

      {

        filteredTasks.length ===0?(
          <p>No tasks yet.Add your first task</p>
        ): (

        filteredTasks.map((item)=>(
          <div key={item.id}>
            {
              editingId === item.id?(
                <div>
                  <input value={editText} onChange={(e)=>setEditText(e.target.value)} />

                  <button onClick={()=>saveEdit(item.id)}>Save</button>
                </div>
              ) : (
                <div className="task">
                  <p
                  className={item.completed? "completed" : ""}
                   onClick={()=>toogleTask(item.id)}>
                    {item.text}
                  </p>

                  <button onClick={()=>startEdit(item)}>
                    Edit
                  </button>

            <button
            onClick={()=>deleteTask(item.id)}>Delete</button>

                </div>
              )
            }
          </div>
        ))

        )
      }

    </div>
  );
}

export default App;