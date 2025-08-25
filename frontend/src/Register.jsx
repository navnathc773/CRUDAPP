import { useState } from "react";
import "./Register.css";
import { useNavigate } from "react-router-dom";

export const Register = () => {

    const[user,setuser]=useState({
        firstname:"",
        lastname:"",
        email:"",
        mobileno:"",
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
        console.log(user);

        const response=await fetch("http://localhost:3000/api/register/done",{
            method:"POST",
            headers:{
                'Content-Type':'application/json',
            },
            body:JSON.stringify(user),
        })
        
        console.log(response);

        if(response.ok){
            alert('data inserted successfully');
            navigate('/login');
        }
        else{
            alert("Duplicate Entry");
        }

    }
  return (
    <div className="auth-wrapper">
      <form className="card" method="POST" onSubmit={handlesubmit}>
        <h1>Create Account</h1>
        <p className="subtext">Join us in a minute. It’s free!</p>

        <div className="grid-2">
          <div className="field">
            <label htmlFor="firstName">First name</label>
            <input id="firstName" name="firstname" type="text" placeholder="John" value={user.firstname}  onChange={handleinput}required />
          </div>

          <div className="field">
            <label htmlFor="lastName">Last name</label>
            <input id="lastName" name="lastname" type="text" placeholder="Doe" value={user.lastname} onChange={handleinput} required />
          </div>
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" placeholder="you@example.com" value={user.email} onChange={handleinput} required />
        </div>

        <div className="field">
          <label htmlFor="phone">Mobile number</label>
          <input id="phone" name="mobileno" type="tel" placeholder="+91 98765 43210" value={user.mobileno} onChange={handleinput} />
        </div>

        <div className="grid-2">
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" placeholder="••••••••" value={user.password}  onChange={handleinput} required />
          </div>
        </div>

        <div className="field checkbox">
          <input id="terms" name="terms" type="checkbox" required />
          <label htmlFor="terms">I agree to the Terms & Privacy Policy</label>
        </div>

        <button className="btn" type="submit">Create account</button>

        <p className="footnote">
          Already have an account? <a href="#">Sign in</a>
        </p>
      </form>
    </div>
  );
};
