import { useDispatch, useSelector } from "react-redux";
import { ClearAll, removeTodo , toggleTodo , setFilter , doAllComplte } from "../features/todoSlice";
import '../App.css'

function RemoveTodos(){
  const todos = useSelector((state) => {
  const all = state.Initial_Todos.Initial_Todos;
  const filter = state.Initial_Todos.filter;

  if (filter === "completed") return all.filter((t) => t.completed);
  if (filter === "inprogress") return all.filter((t) => !t.completed);
  return all;
});

  const dispatch = useDispatch();


  return(
    <div className="flex items-center justify-center ">

      <div className="bg-gray-800 text-white h-130 w-180 rounded-2xl
     mt-10 relative border-2 border-gray-900">

     

<div className="absolute left-50 top-5 text-2xl" >-: Your To-Do :-</div>
<div className="absolute top-20 left-3">
  {
    todos.map((todo)=>(
      <li key={todo.id} className="flex items-center gap-3 mt-2 ">✦
       <div className="bg-gray-500 rounded px-2 flex-1 ">  {todo.text}</div>

       <button className="ml-50 bg-gray-500 px-2 rounded-lg border-2 border-gray-800 hover:bg-gray-400 hover:border-gray-300 transition-colors duration-300 active:bg-gray-600 transition-all duration-500 " onClick={()=> dispatch(removeTodo(todo.id))}>

Delete</button>

       <div>
        <button className=" bg-gray-500 px-2 rounded-lg border-2 hover:border-gray-300 transition-colors duration-300 active:bg-gray-600 transition-all duration-500 border-gray-800 hover:bg-gray-400 active:bg-gray-700" onClick={()=> dispatch(toggleTodo(todo.id))}>{todo.completed ? "Completed" :"In Progress"}</button>
       </div>
      </li>
    ))
  }
</div>





<div className="absolute top-95 left-3 bg-gray-700 px-5 pt-3 pb-3 rounded-lg h-30">

 <h2 className="">Actions</h2>

  <button className="px-2 pt-1 pb-1   mt-5 rounded-lg border-2 hover:border-gray-300 transition-colors duration-300 active:bg-gray-600 transition-all duration-500 border-gray-800 hover:bg-gray-400 active:bg-gray-700" onClick={()=>dispatch(ClearAll())}>Clear All</button>

 <button className="px-2 pt-1 pb-1  ml-2 mt-5 rounded-lg border-2 hover:border-gray-300 transition-colors duration-300 active:bg-gray-600 transition-all duration-500 border-gray-800 hover:bg-gray-400 active:bg-gray-700" onClick={()=>dispatch(setFilter("completed"))}>show completed</button>

  <button className="px-2 pt-1 pb-1  ml-2 mt-5 rounded-lg border-2 hover:border-gray-300 transition-colors duration-300 active:bg-gray-600 transition-all duration-500 border-gray-800 hover:bg-gray-400 active:bg-gray-700" onClick={()=>dispatch(doAllComplte())}>Mark all completed</button>

  <button className="px-2 pt-1 pb-1  ml-2 mt-5 rounded-lg border-2 hover:border-gray-300 transition-colors duration-300 active:bg-gray-600 transition-all duration-500 border-gray-800 hover:bg-gray-400 active:bg-gray-700" onClick={()=>dispatch(setFilter("all"))}>Show all</button>
  <button className=" px-2 pt-1 pb-1  ml-2 mt-5 rounded-lg border-2 hover:border-gray-300 transition-colors duration-300 active:bg-gray-600 transition-all duration-500 border-gray-800 hover:bg-gray-400 active:bg-gray-700" onClick={()=>dispatch(setFilter("inprogress"))}>show in progress todo</button>
</div>

 </div >
    </div>
  )
}

export default RemoveTodos