import axios from "axios";
import { useEffect, useState } from "react";
import { URL_PRODUCTS, URL_USERS } from "../CONST/URL";
import { useNavigate } from "react-router-dom";

export default function AddPage() {
	const [newPrd, setNewPrd] = useState({
		name: "",
		description: "",
		price: 0,
		stock: 0,
		createdBy: "",
		imgURL: "",
	});
	const [isAdmin, setIsAdmin] = useState(null);
	const navigate = useNavigate();
	useEffect(() => {
		const user = JSON.parse(localStorage.getItem("custumer"));
		if (user?.role === "admin") {
			setIsAdmin(user);
			setNewPrd({ createdBy: user.id });
		} else {
			navigate("/");
		}
	}, []);
	function handleAddPrd() {
		axios.post(URL_PRODUCTS, newPrd).then(() => {
			alert("Thêm thành công");
		});
		navigate("/admin");
	}
	return (
		<>
			<form onSubmit={handleAddPrd}>
				<input value={newPrd.name} placeholder="Tên" onChange={(e) => setNewPrd({ ...newPrd, name: e.target.value })} type="text" />
				<input
					value={newPrd.description}
					placeholder="information"
					onChange={(e) => setNewPrd({ ...newPrd, description: e.target.value })}
					type="text"
				/>
				<input placeholder="price" onChange={(e) => setNewPrd({ ...newPrd, price: Number(e.target.value) })} type="number" />
				<input placeholder="stock" onChange={(e) => setNewPrd({ ...newPrd, stock: Number(e.target.value) })} type="number" />
				<input value={newPrd.imgURL} placeholder="dc Ảnh" onChange={(e) => setNewPrd({ ...newPrd, imgURL: e.target.value })} type="text" />

				<button type="submit">thêm</button>
			</form>
		</>
	);
}
