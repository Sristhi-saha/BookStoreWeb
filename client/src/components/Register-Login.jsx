import React, { useState } from 'react'
import Navbar from '../Ui/Navbar'

const RegisterLogin = () => {

  const [active, setActive] = useState(true);

  const [form, setForm] = useState({
    userName: "",
    email: "",
    password: ""
  });

  // FIXED handleChange
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  console.log(form);

  const register = async (e) => {
    console.log("clicked")
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:4000/api/users/register', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      console.log(data);
      if(data.success==true){
        alert(data.message);
        localStorage.setItem("item",data.token);
        console.log("Token stored:", data.token);
         window.location.href="/ViewAllBook"
      }else{
        alert(data.message)
      }

    } catch (e) {
      console.log(e);
    }
  };

  const Login = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:4000/api/users/login', {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      console.log(data);

      if(data.success==true){
        alert(data.message)
        localStorage.setItem("item",data.accessToken);
          window.location.href="/ViewAllBook"
      }else{
        alert(data.message)
      }

    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className='bg-[#6699a572] w-full h-screen'>
      <div className="pt-5">
        <Navbar />
      </div>

      <div className="pt-8 w-full flex justify-center p-5">
        
        {/* REGISTER */}
        {active ? (
          <div className="bg-[#68a3a0b5] regi w-[400px] p-8 h-[500px] rounded-2xl flex justify-center">
            <form onSubmit={register} className='Register'>
              <h3 className='font-semibold text-[20px] text-center underline pb-8'>Register</h3>

              <label className='text-[18px] font-semibold'>Name :</label>
              <input
                name="userName"
                value={form.userName}
                type="text"
                placeholder='Enter Your Name'
                onChange={handleChange}
                className='border-[#6b6ba4] border-2 p-2 w-full mt-2 focus:outline-none mb-4'
              />

              <label className='text-[18px] font-semibold'>Email :</label>
              <input
                name="email"
                value={form.email}
                type="text"
                placeholder='Enter Your Email'
                onChange={handleChange}
                className='border-[#6b6ba4] border-2 p-2 w-full mt-2 focus:outline-none mb-4'
              />

              <label className='text-[18px] font-semibold'>Password :</label>
              <input
                name="password"
                value={form.password}
                type="password"
                placeholder='Password'
                onChange={handleChange}
                className='border-[#6b6ba4] border-2 p-2 w-full mt-2 focus:outline-none mb-4'
              />

              <button className='cursor-pointer p-4 bg-[#5171a1] rounded-xl text-white w-full text-[18px] font-semibold'>
                SUBMIT
              </button>

              <p className='pt-4 text-center cursor-pointer' onClick={() => setActive(false)}>
                Already registered? Login
              </p>
            </form>
          </div>
        ) : (
          
          /* LOGIN */
          <div className="bg-[#5772a5b1] log w-[400px] p-8 h-[500px] rounded-2xl flex justify-center">
            <form onSubmit={Login} className='Login'>
              <h3 className='font-semibold text-[20px] text-center underline pb-4'>Login</h3>

              <label className='text-[18px] font-semibold'>Name :</label>
              <input
                name="userName"
                type="text"
                placeholder='Enter Your Name'
                onChange={handleChange}
                className='border-[#80B1B0] border-2 p-2 w-full mt-2 focus:outline-none mb-2'
              />

              <p className='text-center underline'>Or Email</p>

              <label className='text-[18px] font-semibold mt-4'>Email :</label>
              <input
                name="email"
                type="text"
                placeholder='Enter Your Email'
                onChange={handleChange}
                className='border-[#80B1B0] border-2 p-2 w-full mt-2 focus:outline-none mb-4'
              />

              <label className='text-[18px] font-semibold mt-4'>Password :</label>
              <input
                name="password"
                type="password"
                placeholder='Enter Your Password'
                onChange={handleChange}
                className='border-[#80B1B0] border-2 p-2 w-full mt-2 focus:outline-none mb-4'
              />

              <button className='cursor-pointer p-4 bg-[#80B1B0] rounded-xl text-white w-full text-[18px] font-semibold'>
                SUBMIT
              </button>

              <p className='pt-4 text-center cursor-pointer' onClick={() => setActive(true)}>
                New? Register
              </p>
            </form>
          </div>
        )}
      </div>

    </div>
  );
};

export default RegisterLogin;
