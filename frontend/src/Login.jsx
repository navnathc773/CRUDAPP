import { useEffect, useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./auth/Auth.jsx";



export const Login = () => {
    const {storeToken}=useAuth();

    const[user,setuser]=useState({
        email:"",
        password:"",
    })



    const navigate=useNavigate();

    const handleinput=(e)=>{
        const name=e.target.name;
        const value=e.target.value;

        setuser((prev)=>({...prev,[name]:value}));
    }

    const handlesubmit=async(e)=>{
        e.preventDefault();

        const response=await fetch("http://localhost:3000/api/login/data",{
            method:'POST',
            headers:{
                'Content-Type':'application/json',
            },
            body:JSON.stringify(user),
        })

        const debate=await response.json();
        console.log(debate);

        if(response.ok){
          alert("login successfully");
          storeToken(debate.token);
          // localStorage.setItem("token",debate.token);
          navigate('/allData');
        }
        // if(response.ok){
        //   // console.log("sdlfksldflk",response.token);
        //   // console.log(debate);
        //     alert("login successfully");
        //     storeToken(debate.token);
        //     // localStorage.setItem("token",)
        //     navigate('/');
        // }
        // console.log(user);
    }

  return (
    <div className="auth-wrapper">
      <form className="card" onSubmit={handlesubmit}>
        <h1>Welcome Back</h1>
        <p className="subtext">Login to continue</p>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="you@example.com" value={user.email} onChange={handleinput} required />
        </div>

        <div className="field">
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" placeholder="••••••••" value={user.password} onChange={handleinput} required />
        </div>

        <button className="btn" type="submit">Login</button>

        <p className="footnote">
          Don’t have an account? <a href="#">Register</a>
        </p>
      </form>
    </div>
  );
};
