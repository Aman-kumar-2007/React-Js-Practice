import { useState } from 'react'
import './App.css'

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
  }
  )

  const handleChange = (e) =>{
    setForm({
      ...form,
       [e.target.name]: e.target.value,
  })
  }

  const handleSubmit = (e)=>{
     e.preventDefault();
    console.log(form);
  }


  return (
    <>
    <form onSubmit={handleSubmit} >
      <input type="text" name='name' value={form.name} placeholder='Enter name' onChange= {handleChange} />
      <input type="email" name="email" value={form.email} placeholder='Enter name' onChange= {handleChange} />
       <button type="submit">Submit</button>
       </form>
    </>
  )
}

export default App
