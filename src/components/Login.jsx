import React, { useState } from 'react'
import { MycontextUser } from '../context/context'

const Login = () => {
const {login}  =   MycontextUser();
    const [ formdata, setFormdata] = useState({email:"" , password:""})   
    
    const handleSubmit = (e) => {
        e.preventDefault();
        login(formdata);
        setFormdata({email:"" , password:""})
    }
  return (
    <section>
        <div className="container">
        <div>Login</div>
        <form  onSubmit={handleSubmit}>
            <input type="email" placeholder='email' value={formdata.email} onChange={(e) => setFormdata({...formdata, email:e.target.value})} />
            <input type="password" placeholder='password' value={formdata.password} onChange={(e) => setFormdata({...formdata, password:e.target.value})} />
            <input type="submit" value='Login' />
        </form>
            
        </div>
    </section>
  )
}

export default Login