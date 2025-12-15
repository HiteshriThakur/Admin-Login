import { useEffect } from "react";
import axios from "axios";


const API = "http://localhost:5000";


export default function AdminDashboard() {
useEffect(() => {
axios.get(`${API}/api/admin/dashboard`, {
headers: {
Authorization: `Bearer ${localStorage.getItem("adminToken")}`
}
});
}, []);


return <h1>Welcome Admin</h1>;
}