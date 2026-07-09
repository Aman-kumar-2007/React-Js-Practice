import { useState } from 'react'
import './App.css'

function App() {
  const [charCount,setCharCount] = useState(0);
  const [sentence,setSentence] = useState('');

  const change = (e)=>{
    setSentence(e.target.value);
    setCharCount(e.target.value.length);
  }

  return (
    <>
    <textarea name="" value={sentence} id="" onChange={change}>
    </textarea>
    <p>Character: {charCount}</p>
    </>
  )
}

export default App
