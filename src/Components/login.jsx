import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '@/API/User'
import './signup.css'

const ADMIN_CREDENTIALS = { email: 'admin', password: 'admin' }

const Login = () => {
  const navigate = useNavigate()

    // holds the input values for login
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

    // updates info on every input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

    // send the email and password to the backend when the form is submitted
const handleSubmit = async (e) => {
  e.preventDefault()
  setError('')

  // check if the user is the admin user
  if ( // only allow admin login in development mode
    import.meta.env.DEV &&
    form.email === ADMIN_CREDENTIALS.email &&
    form.password === ADMIN_CREDENTIALS.password
  ) { // admin user is logged in
    const admin = {
      name: 'Admin',
      email: ADMIN_CREDENTIALS.email,
      authenticated: true,
      isAdmin: true,
    }
    // admin user is not stored in the backend, so we store it in localStorage for development purposes
    localStorage.setItem('user', JSON.stringify(admin))
    navigate('/Dashboard')
    return
  }

  try {
    const data = await loginUser(form)

    // remember who is logged in
    localStorage.setItem('user', JSON.stringify(data))
    navigate('/Dashboard')
  } catch (err) {
    setError(err.message)   // "Forkert email eller password"
  }
}

  return (
    <div className="PageCenter loginCenter">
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
                  {import.meta.env.DEV && (
                    <p className='login-help'>
                      Admin login: {ADMIN_CREDENTIALS.email} / {ADMIN_CREDENTIALS.password}
                    </p>
                  )}
                  {error && <p className='error'>{error}</p>}
                  <button type="submit" className="btn-solid theme-success">Sign in</button>
              </div>
          </form>
            <div className='login'>
                <Link to="/Signup" className="signup-link">Don't have an account?</Link>
            </div>
        </div>
    </div>
  )
}

export default Login
