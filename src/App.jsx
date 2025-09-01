

import './App.css'
import AddTodos from './components/addTodos'
import RemoveTodos from './components/removeTodos'

function App() {
  

  

  


  


  return (
   <div className=''>

<div className='flex justify-center mt-10'>
  <h1 className=' text-6xl font-bold inline-block px-4 py-2  ' style={{ fontFamily: 'Comic Sans MS, cursive, sans-serif' }} >

 Notes 

</h1>
</div>
    <div>
<AddTodos/>
<RemoveTodos/>

    </div>
   </div>
  )
}

export default App
