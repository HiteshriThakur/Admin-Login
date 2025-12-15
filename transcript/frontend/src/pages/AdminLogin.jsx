import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/admin.css";


const API = "http://localhost:5000";


export default function AdminLogin() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const navigate = useNavigate();


const handleLogin = async (e) => {
e.preventDefault();
const res = await axios.post(`${API}/api/admin/login`, { email, password });
localStorage.setItem("adminToken", res.data.token);
navigate("/admin/dashboard");
};


return (
<div className="login-container">
<form onSubmit={handleLogin} className="login-box">
   
<h2>Admin Login</h2>
<input placeholder="Email" onChange={e => setEmail(e.target.value)} />
<input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
<button>Login</button>
</form>
</div>

)};
