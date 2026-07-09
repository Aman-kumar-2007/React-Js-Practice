import { useState } from 'react'
import './App.css'

function App() {
  const [text,setText] = useState('');

  const changePe = (e)=>{
    setText(e.target.value)
  }

  return (
    <>
    <input type="text" value={text} onChange={changePe}/>
    <p>{text}</p>
    </>
  )
}

export default App
