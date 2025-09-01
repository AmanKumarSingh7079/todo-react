import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todoSlice";
import '../App.css'


function AddTodos(){

  const[input , setInput] = useState('');
  const dispatch = useDispatch();

  const submitTODO = (e)=>{
    e.preventDefault();
    dispatch(addTodo(input))
    setInput('')
  }

  return(
<div className="flex items-center justify-center ">
    <div className="bg-gray-800 text-white mt-10 mb-0 w-180 h-20 relative border-3 border-gray-900 rounded-md ">

<form onSubmit={submitTODO} className="text-white">
<input type="text" placeholder="Enter Todo" value={input} onChange={(e)=> setInput(e.target.value)} className="absolute left-7 top-5 bg-gray-400 rounded-md w-120 h-11 px-5 border-black border-3 hover:border-gray-300 transition-colors duration-300 text-black "/>

<button type="submit" className="absolute left-130 bg-gray-400 text-black rounded-md w-40 top-5 h-11 border-black border-3  hover:border-gray-300 transition-colors duration-300 active:bg-gray-600 transition-all duration-500">Add Todo</button>

</form>

    </div>
</div>
  )

}



export default AddTodos