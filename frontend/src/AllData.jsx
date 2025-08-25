import { useState, useEffect } from "react";
import "./AllData.css"; // 👈 create CSS file for styling
import { useAuth } from "./auth/Auth.jsx";
import {Link} from "react-router-dom";

export const AllData = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/logo/getData", {
          method: "GET",

        });

        if (response.ok) {
          const local = await response.json();
          console.log(local);
          setUsers(local);
        } else {
          console.log("Failed to fetch data");
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const handleDelete=async(id)=>{
    console.log(id);
    const response=await fetch(`http://localhost:3000/api/delete/${id}`,{
        method:"DELETE",
    });

    if(response.ok){
        alert("data deleted successfully");
        setUsers((prevUsers) => prevUsers.filter((user) => user._id !== id));

    }
  }

  

  return (
    <div className="admin-container">
      <h1>📋 All Users Data</h1>
      <table className="admin-table">
        <thead>
          <tr>
            <th>Sr. No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Role</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>{user.firstname} {user.lastname}</td>
                <td>{user.email}</td>
                <td>{user.mobileno}</td>
                <td>{user.password}</td>
                <td><Link to={`/user/edit/${user._id}`}><button>Edit</button></Link></td>
                <td><button style={{cursor:"pointer"}} onClick={()=>handleDelete(user._id)}>Delete</button></td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5">No data available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
