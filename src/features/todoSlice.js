import { createSlice , nanoid } from "@reduxjs/toolkit"

const initialState = {
  Initial_Todos : [{id : 1 , text :"Hello" , completed: true }],
  filter:"all",
}

export const todoSlice = createSlice({

  name: "todo_name",
  initialState,
  reducers:{

    addTodo:(state, action)=>{
      const todo = {
        id: nanoid(),
        text: action.payload
      }
      state.Initial_Todos.push(todo);
    },

  removeTodo:(state, action)=>{
    state.Initial_Todos = state.Initial_Todos.filter((todo)=> todo.id !== action.payload)
  }
,

  toggleTodo:(state, action)=>{
const todo = state.Initial_Todos.find(t=>t.id === action.payload);
if(todo) todo.completed = !todo.completed;
  }

,
  ClearAll:(state, action)=>{
state.Initial_Todos = [];
  }

      ,

      doAllComplte:(state)=>{
        state.Initial_Todos.forEach(t=>t.completed = true)
      },

//       findComplete:(state, action)=>{
//         state.Initial_Todos = state.Initial_Todos.filter(t=>t.completed)
//       },

//       findAll:(state)=>{
// state.Initial_Todos = state.Initial_Todos.filter()
//       }

//       ,
//       findnoCompleted:(state)=>{
//         state.Initial_Todos = state.Initial_Todos.filter(t=>t.completed == false)
//       }

setFilter:(state, action)=>{
  state.filter = action.payload
}
  }


})

export const {addTodo , removeTodo , toggleTodo , ClearAll , doAllComplte , setFilter} = todoSlice.actions
export default todoSlice.reducer