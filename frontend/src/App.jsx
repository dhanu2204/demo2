import React,{useState, useEffect} from 'react'

const App = () => {
const [name,setName] = useState("")
  return (
    <div>
    <div style={{color: "red", display: "flex", justifyContent: "center", alignItems: "center"}}>
      hello, this is my new kubernetes learning phase
    </div><br />
    <form style={{display: "flex", justifyContent: "center"}}>
      <input type="text" placeholder="Enter name" value={name} onChange={(e)=> setName(e.target.value)} />
    </form>
    <br />
    <div style={{display: "flex", justifyContent: "center"}}>{name}</div>
    </div>
  )
}

export default App