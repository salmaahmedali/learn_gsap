import { useState } from 'react'
import ArrayState from './components/ArrayState'
import ChallengeArray from './components/ChallengeArray'

function App() {
const[player,setPlayer]=useState({
  score:10,
  firstname:"",
  lastname:""
})
  return (
    <>
      {/* <ArrayState/> */}
      {/* <label className='text-black'>score:{player.score}</label>
      <button className='px-4 py-2 rounded-md bg-red-500 ' onClick={()=>setPlayer({...player,score:player.score + 1})}>+</button>
      <label className='text-black'>first name</label>
      <input  type="text" className="border-2 border-gray-300 rounded-md p-2 text-black" onChange={(e)=>{setPlayer({...player,firstname:e.target.value})}} />
      <label className='text-black'>last name</label>
      <input  type="text" className="border-2 border-gray-300 rounded-md p-2 text-black" onChange={(e)=>{setPlayer({...player,lastname:e.target.value})}} /> */}
<ChallengeArray/>
    </>
  )
}

export default App
