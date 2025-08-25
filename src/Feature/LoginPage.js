import { useEffect, useState } from "react";
import axios from "axios";
import { URL_USERS } from "../CONST/URL";
import { useNavigate } from "react-router-dom";
export default function LoginPage() {
	const [form, setForm] = useState({
		username: "",
		password: "",
	});
	const [users, setUsers] = useState([]);
	const navigate = useNavigate();
	useEffect(() => {
		axios.get(URL_USERS).then((res) => {
			setUsers(res.data);
		});
	});
	function handleLogin() {
		const strUser = users.find((item) => item.username === form.username && item.password === form.password);
		if (strUser) {
			localStorage.setItem("custumer", JSON.stringify(strUser));
			alert("success");
			navigate("/");
		} else {
			alert("wrong pass or username");
		}
	}

	return (
		<>
			{/* <div style={{ width: "100%", height: "700px", border: "1px solid black", display: "flex", justifyContent: "center" }}>
				<form onSubmit={handleLogin}>
					<div style={{ width: "50%", height: "500" }}>
						<input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} className="input-login" type="text" />{" "}
						<br />
						<input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input-login" type="text" />
						<button type="submit" className="input-login">
							Login
						</button>
						<button className="">Dang Ky</button>
					</div>
				</form>
			</div> */}
			<div className="login-gif">
				<div className="login-dashboard">
					<form onSubmit={handleLogin} >
						<input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} className="input-login" type="text" />{" "}
						<br />
						<input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input-login" type="text" />{" "}
						<br />
						<button type="submit" className="input-login">
							Login
						</button>
						<button  >Dang Ky</button>
					</form>
				</div>
			</div>
		</>
	);
}
