import { useState , useEffect} from "react";
import "./App.css";

function App(){

  const[task,setTask] = useState("");
  const [tasks,setTasks] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("tasks") || "[]");
      if (!Array.isArray(saved)) return [];
      const seen = new Set();
      return saved.slice(0, 1000).filter(t => {
        if (!t || !((typeof t.id === "string" && t.id.length <= 128 && t.id.length > 0) || Number.isSafeInteger(t.id)) || seen.has(t.id) || typeof t.text !== "string" || !t.text.trim() || t.text.length > 500 || typeof t.completed !== "boolean") return false;
        seen.add(t.id); return true;
      }).map(({id,text,completed}) => ({id,text,completed}));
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

    if(!task.trim() || task.trim().length > 500 || tasks.length >= 1000) return;

    const newTask = {
      id:crypto.randomUUID(),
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
    if (!editText.trim() || editText.trim().length > 500) return;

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

      <input type="text" maxLength={500} value={task} placeholder="Enter a task" onChange={(e)=>setTask(e.target.value)}
      onKeyDown={(e)=>{
        if(e.key==="Enter") addTask();
      }} />

      <button onClick={addTask} disabled={tasks.length >= 1000}>Add</button>
      {tasks.length >= 1000 && <p>Task limit reached. Delete a task to add another.</p>}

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
                  <input maxLength={500} value={editText} onChange={(e)=>setEditText(e.target.value)} />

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