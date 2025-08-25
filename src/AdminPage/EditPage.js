import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { URL_PRODUCTS } from "../CONST/URL";

export default function EditPage() {
	const [prd, setPrd] = useState([]);
	const { id } = useParams();
	const navigate = useNavigate();
	const [newPrd, setNewPrd] = useState({
		name: "",
		description: "",
		price: 0,
		stock: 0,
		createdBy: "",
		imgURL: "",
	});
	useEffect(() => {
		axios.get(`${URL_PRODUCTS}/${id}`).then((res) => {
			setPrd(res.data);
			setNewPrd(res.data);
		});
	}, []);
	function handleSubmit() {
		axios.put(`${URL_PRODUCTS}/${id}`, newPrd);
		navigate("/admin");
	}
	return (
		<>
			<form onSubmit={handleSubmit}>
				<input value={newPrd.name} placeholder="Tên" onChange={(e) => setNewPrd({ ...newPrd, name: e.target.value })} type="text" />
				<input
					value={newPrd.description}
					placeholder="information"
					onChange={(e) => setNewPrd({ ...newPrd, description: e.target.value })}
					type="text"
				/>
				<input value={newPrd.price} placeholder="price" onChange={(e) => setNewPrd({ ...newPrd, price: Number(e.target.value) })} type="number" />
				<input value={newPrd.stock} placeholder="stock" onChange={(e) => setNewPrd({ ...newPrd, stock: Number(e.target.value) })} type="number" />
				<input value={newPrd.imgURL} placeholder="dc Ảnh" onChange={(e) => setNewPrd({ ...newPrd, imgURL: e.target.value })} type="text" />

				<button type="submit">fix</button>
			</form>
		</>
	);
}
