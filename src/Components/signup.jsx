import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './signup.css'

const Signup = () => {
  const navigate = useNavigate()

  // hold every input fields value
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    fieldOfStudy: '',
    password: '',
    confirm: '',
  })
  const [error, setError] = useState('')

  // Runs on every click updates the matching field
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  // Runs when the form is submitted
  const handleSubmit = async (e) => {
    e.preventDefault()

        if (!STUDIES.includes(form.fieldOfStudy)) {
        setError('Please choose a field of study from the list')
          return
        }

        if (!/^[^@\s]+@([a-z0-9-]+\.)*aau\.dk$/i.test(form.email)) {
          setError('AAU mail required')
          return
        }

        if (form.password !== form.confirm) {
          setError('Passwords do not match')
          return
        }
        

      const res = await fetch('http://localhost:8080/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phoneNumber: form.phone,       
          fieldOfStudy: form.fieldOfStudy,
          password: form.password,
        }),
      })
    const data = await res.json()

    if (!res.ok) {
      setError(data.error)   //"An account with this email already exists"
      return
    }
    navigate('/Login')
  }

  const STUDIES = [
  'Computer Science',
  'Software',
  'Information Technology',
  'Interaction Design',
  'Data Science and Machine Learning',
]

  return (
    <div className='addUser'>
      <h3>Sign Up</h3>
      <form className='addUserForm' onSubmit={handleSubmit}>
        <div className='inputGroup'>
          <label htmlFor='name'>Name:</label>
          <input type='text' id='name' name='name'
            value={form.name} onChange={handleChange}
            autoComplete='off' placeholder='Enter your name' />

          <label htmlFor='email'>AAUmail:</label>
          <input type='text' id='email' name='email'
            value={form.email} onChange={handleChange}
            autoComplete='off' placeholder='Enter your AAUmail' />

          <label htmlFor='phone'>Phone Number(Optional):</label>
          <input type='text' id='phone' name='phone'
            value={form.phone} onChange={handleChange}
            autoComplete='off' placeholder='Enter phone number' />

          <label htmlFor='fieldOfStudy'>Field of Study:</label>
          <select
            id='fieldOfStudy'
            name='fieldOfStudy'
            value={form.fieldOfStudy}
            onChange={handleChange}
          >
            <option value='' disabled>Choose field of study</option>
            {STUDIES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <label htmlFor='password'>Password:</label>
          <input type='password' id='password' name='password'
            value={form.password} onChange={handleChange}
            autoComplete='off' placeholder='Enter password' />

          <label htmlFor='confirm'>Confirm Password:</label>
          <input type='password' id='confirm' name='confirm'
            value={form.confirm} onChange={handleChange}
            autoComplete='off' placeholder='Confirm password' />

          {error && <p style={{ color: 'red' }}>{error}</p>}

          <button type='submit' className='btn-solid theme-success'>Signup</button>
        </div>
      </form>
      <div className='login'>
        <p>Already have an account?</p>
        <Link to='/login' className='btn-solid theme-primary'>Login</Link>
      </div>
    </div>
  )
}

export default Signup