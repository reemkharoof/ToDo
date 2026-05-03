import { useState } from "react";
import "./App.css";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const[filter,setFilter] =useState("all");

  const addTodo = () => {
    if (todo === "") return;
    setTodos([...todos, { text: todo, done: false }]);
    setTodo("");
  }

  const deleteTodo = (index) => {
    setTodos(todos.filter((item, i) => i != index));
  }

  const toggleDone =(index) =>{
      setTodos(
        todos.map((item,i) =>{
          if(i===index){
            return {...item,done:!item.done}
          }
          return item
        })
      )
      }
     const filteredTodos =todos.filter((item)=>{
    if(filter==="active")return !item.done;
    else if(filter==="complete")return item.done
    else return true;
  })

  return (
    <div className="content">
      <div className="container">
        <div className="contentedd">
          <div className="section1">
            <input
              type="text"
              value={todo}
              onChange={(e) => setTodo(e.target.value)}
            />
            <button onClick={addTodo}>Add Todo</button>
          </div>
        </div>
        <div className="section2">
          '<button onClick={()=> setFilter("all")}>All</button>
          <button onClick={() =>setFilter("active")}>Active</button>
          <button onClick={()=>setFilter("complete")}>Complete</button>
        </div>
         {filteredTodos.map((item, index) => (
            <div key={index} className="todo-item">
              <span onClick={()=>toggleDone(index)} style={{textDecoration:item.done?"line-through":"none"}}>{item.text}</span>
              <button onClick={() => deleteTodo(index)}>❌</button>
            </div>
          ))}
        <div className="section3">
        </div>
      </div>
    </div>
  );
}
export default App;






