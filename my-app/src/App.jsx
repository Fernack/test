import { useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:3000'

function App() {
  const [formData, setFormData] = useState({
    id: 0,
    amount: 0,
    description: ''
  })

  const submitHandler = (e) =>{
    e.preventDefault();

    try {
      fetch(API_URL,{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        amount: formData.amount,
        description: formData.description
      })
    })
    } catch (error) {
      console.log('error');
    }
    finally{
      setFormData({
        id: 0,
        amount: 0,
        description: ''
      })
    }
    
  }

  return (
      <form onSubmit={submitHandler}>
        <label htmlFor="">
          amount
        </label>
        <input type="number" value={formData.amount} />
        <br />
         <label htmlFor="" >
          description
        </label>
        <input type="text" value={formData.description} placeholder='Enter a description'onChange={
          (e) => setFormData({
            ...formData,
            description: e.target.value
          })
         } />
         <br />
         <br />
        <button type="submit">Submit</button>
      </form>
  )
}

export default App
