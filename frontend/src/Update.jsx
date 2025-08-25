import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./Update.css";   // 👈 import CSS

export const Update = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const navigate=useNavigate();
  const [data, setData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    mobileno: "",
  });

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/edit/${id}`);
        if (!response.ok) throw new Error("Failed to fetch user");

        const result = await response.json();
        console.log("Fetched user:", result);

        // ✅ set form state with fetched data
        setData({
          firstname: result.msg.firstname,
          lastname: result.msg.lastname,
          email: result.msg.email,
          mobileno: result.msg.mobileno,
        });
      } catch (error) {
        console.error("Error fetching user:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id]);

  const handleInput = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    console.log("Form submitted:", data);
    // here you can send PUT request to backend
    const response=await fetch(`http://localhost:3000/api/update/${id}`,{
        method:"PATCH",
        headers:{
            'Content-Type':"application/json",
        },
        body:JSON.stringify(data),
    });

    if(response.ok){
        alert("data updated successfully");
        navigate('/allData');
    }
  };

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="update-container">
      <h1>Edit User</h1>
      <form className="update-form" onSubmit={handleSubmit}>
        <label>First Name:</label>
        <input
          type="text"
          name="firstname"
          value={data.firstname}
          onChange={handleInput}
        />

        <label>Last Name:</label>
        <input
          type="text"
          name="lastname"
          value={data.lastname}
          onChange={handleInput}
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={data.email}
          onChange={handleInput}
        />

        <label>Mobile No:</label>
        <input
          type="text"
          name="mobileno"
          value={data.mobileno}
          onChange={handleInput}
        />

        <button type="submit">Update</button>
      </form>
    </div>
  );
};
