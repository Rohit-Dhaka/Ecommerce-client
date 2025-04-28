import React, { useState } from 'react'
import { MycontextUser } from '../context/context'


const Singup = () => {
    const [ formdata, setFormdata] = useState({name:"" , email:"" , password:"" , role:""})
    const {singup} = MycontextUser(); 
    
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        singup(formdata);

        setFormdata({name:"" , email:"" , password:"" , role:""})

    }
  return (
    <section>

    <div className="container">
        <form  onSubmit={handleSubmit}>
            <input type="text" placeholder='name'  value={formdata.name} onChange={(e) => setFormdata({...formdata, name:e.target.value})} />
            <input type="email" placeholder='email'  value={formdata.email} onChange={(e) => setFormdata({...formdata, email:e.target.value})} />
            <input type="password" placeholder='password'  value={formdata.password} onChange={(e) => setFormdata({...formdata, password:e.target.value})} />
            <select name="" id="" value={formdata.role} onChange={(e) => setFormdata({...formdata, role:e.target.value})}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
            </select>
            <input type="submit" value='Singup' />
        </form>
    </div>

    </section>
  )
}

export default Singup