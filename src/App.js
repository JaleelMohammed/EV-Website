import React, { useState } from 'react'
import './index.css'

export default function App() {

  const[data,setData]=useState()
  const[val ,setVal]=useState([])

 
  const todoList=(e)=>{
    e.preventDefault();
    setVal([...val,data])
 
    setData('')
    
  }

  const delet=(index)=>{
  //  const item=val;
  //  item.splice(index,1)
   setVal(val.filter((items,key)=>key!==index)) 
    
  }
return (
  <div className="todo-app">

    <div className="todo-container">
    <h1>Todo App</h1>
    <form className="input-box" onSubmit={todoList}>

      <input type="text" value={data} placeholder='Enter items...' required onChange={(e)=>setData(e.target.value)}/>
      
    </form>
    </div>
    
    {val.map((v,index)=>{
      return <ul key={index} >
        <li > <input  type="checkbox"/> {v} <i onClick={()=>delet(index)}>X</i></li>
        </ul>
    })}
        
     
      
  </div>
 
)
}

