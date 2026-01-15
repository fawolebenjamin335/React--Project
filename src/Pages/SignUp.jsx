import React, { useState } from 'react'


const SignUpForm = () => {
    const [formData, setFormData]= useState({
        username:"",
        email:"",
        password:"",
        terms:false
    });
    
    const handleChange=(e)=>{
        const {name, value, type, checked}= e.target;
        setFormData(prev =>({...prev, [name]:type ==="checkbox"? checked:value
        }))
    };
    
    const handleSubmit=(e)=>{
        e.preventDefault();
        console.log("Submitted:", formData);};
        
        return (<form onSubmit={handleSubmit} className='max-w-md mx-auto mt-20 p-6 bg-amber-100 rounded-xl shadow-lg'>
            <img src="/src/assets/name.png" alt="Logo" className=' w-[10em] h-auto ' />
            <h2 className='text-2xl font-bold mb-6'>Sign Up</h2>
            <input name='username'
            type="username"
            value={formData.username}
            onChange={handleChange}
            placeholder='Username'
            className='w-full p-3 border-blue-800 border focus:outline-blue-800 rounded mb-4'/>
            <input name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder='Email'
            className='w-full p-3 border-blue-800 border focus:outline-blue-800 rounded mb-4'/>
            <input name="password"
            type='password'
            value={formData.password}
            onChange={handleChange}
            placeholder='Password'
            className='w-full p-3 border-blue-800 border focus:outline-blue-800 rounded mb-4'/>
            <label htmlFor="" className='flex items-center gap-2 mb-6'>
                {/* <input name='terms'type="checkbox"checked={formData.terms}onChange={handleChange}value={true}/><span className='text-white'>I agree to the terms</span></label><button type='submit' disabled={!formData.terms || !formData.username || !formData.email || !formData.password }className='w-full py-3 bg-green-500 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400'>Create Account</button ></form>  )} */}
            <input name='terms'
            type="checkbox"
            checked={formData.terms}
            onChange={handleChange}
            className=" text-amber-900 "
            value={true}/>
            <span className='text-amber-800'>I agree to the terms</span>
             </label>
             
             <button type='submit' 
             disabled={!formData.terms || !formData.username || !formData.email || !formData.password }
             className='w-full py-3 bg-green-500 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400'>Create Account</button ></form>
            )}
        
        
        
        
        export default SignUpForm