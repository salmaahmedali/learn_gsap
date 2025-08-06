import React, { useState } from 'react'

function ArrayState() {
     const handleAdditem=()=>{
      setItems([...items,{id:items.length+1,name:devicename}])
    }
    const handleDeleteItem=(id)=>{
      setItems(items.filter(item=>item.id !=id))
    }
    const handleUpdateItems = (id) => {
setItems(items.map(item => item.id === id ? {...item, name: devicename + "p"} : item));  
    }
    const[items,setItems]=useState([{id:1,name:"tablet"},{id:2,name:"iphone"},{id:3,name:"macbook"},{id:4,name:"watch smart"}])
    const[devicename,setDevicename]=useState("")
    const itemsList=items.map((item,id)=>{
        return( <li className='flex' key={id}>{item.name}
        <button className="text-white bg-red-500 px-4 py-2 rounded-md" onClick={() => handleDeleteItem(item.id)}>Delete</button>      
        <button className='bg-slate-500 text-white rounded-md px-4 py-2' onClick={()=>handleUpdateItems(item.id)}>update</button>
</li>
        )
    })
 
  return (
    <div className='text-black flex flex-col items-center gap-4 justify-center'>
      {itemsList}
      <input type="text" className='border-2 border-gray-300 p-2 rounded-md' placeholder='Enter device name' value={devicename} onChange={(e)=>setDevicename(e.target.value)} />
      <button className='bg-blue-500 text-white px-4 py-2 rounded-md' onClick={handleAdditem}>add item</button>
    </div>
  )
}

export default ArrayState
