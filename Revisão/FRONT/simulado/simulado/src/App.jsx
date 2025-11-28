import { useState } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")


  const handleLogin = (e) => {
    e.preventDefault()
    console.log(email)
    console.log(password)
  }

  return (
    <section className='dad'>
      <form onSubmit={handleLogin}>
        <input type='email' name='email' placeholder='email' onChange={(e) => setEmail(e.target.value)} />
        <input type='password' name='password' placeholder='password' onChange={(e) => setPassword(e.target.value)} />
        <button className='button'>Login</button>
      </form>
    </section>
  )
}

export default App
