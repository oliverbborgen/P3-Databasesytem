import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './login.css'

const Login = () => {
  const navigate = useNavigate()

    // holds the input values
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

    // updates info on every keystroke
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

    // send the email and password to the backend when the form is submitted
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      const res = await fetch('http://localhost:8080/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error)   // "Forkert email eller password"
        return
      }

      // remember who is logged in
      localStorage.setItem('user', JSON.stringify(data))
      navigate('/Dashboard')
    } catch {
      setError('Could not reach the server. Try again.')
    }
  }

  return (
    <div className='addUser'>
        <h3>Sign in</h3>
        <form className='addUserForm' onSubmit={handleSubmit}>
            <div className='inputGroup'>
                <label htmlFor='AAUmail'>AAUmail:</label>
                <input
                type='text'
                id='AAUmail'
                name='email'
                value={form.email}
                onChange={handleChange}
                autoComplete='off'
                placeholder='Enter your AAUmail'
                />
               <label htmlFor='Password'>Password:</label>
                <input
                type='password'
                id='Password'
                name='password'
                value={form.password}
                onChange={handleChange}
                autoComplete='off'
                placeholder='Enter your password'
                />
                {error && <p className='error'>{error}</p>}
                <button type="submit" className="btn-solid theme-success">Sign in</button>
            </div>
        </form>
        <div className='login'>
            <p>Don't have an account?</p>
            <Link to="/Signup" className="btn-solid theme-primary">Sign up</Link>
        </div>
    </div>
  )
}

export default Login
