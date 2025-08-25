import axios from "axios";
import { useEffect, useState } from "react";
import { URL_ORDERS, URL_PRODUCTS } from "../CONST/URL";
import { useNavigate, useParams } from "react-router-dom";

export default function UserStorage() {
	const [prd, setPrd] = useState([]);
	const { id } = useParams();
	const navigate = useNavigate();
	const [items, setItems] = useState([]);
	const [quantity, setQuantity] = useState(1);
	const [newItems, setNewItems] = useState(null);


	useEffect(() => {
		axios.get(`${URL_PRODUCTS}/${id}`).then((res) => {
			setPrd(res.data);
		});
		const user = JSON.parse(localStorage.getItem("custumer"));
		axios.get(URL_ORDERS).then((or) => {
			const userStr = or.data.filter((order) => order.userId === user?.id);
			setItems(userStr);
		});
	}, []);

	function handleBuy() {
		const user = JSON.parse(localStorage.getItem("custumer"));
		const order = {
			userId: user?.id,
			status: "pending",
			items: [
				{
					productId: prd?.id,
					quantity: parseInt(quantity),
				},
			],
		};
		axios.post(URL_ORDERS, order).then((res) => {
			setNewItems(res.data);
			window.location.reload()
		});
	}
	
	return (
		<>
			<div style={{ display: "flex", width: "100%" }}>
				<div style={{ width: "50%" }} className="right">
					<button onClick={() => navigate("/")}>Back</button>
					<p>Danh sách sản phẩm</p>
					<li>{prd.name}</li>
					<li>{prd.description}</li>
					<li>{prd.price}</li>
					<input type="number" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="Nhập số lượng cần mua" />
					<button onClick={handleBuy}>Mua</button>
				</div>
				<div className="left">
					<p>Danh sách bạn đặt</p>
					<ul>
						{items.map((order) => (
							<li>
								Trạng thái :{order.status} <br />
								Sản phẩm :{" "}
								{order.items.map((it) => (
									<span>{it.quantity}</span>
								))}
							</li>
						))}
					</ul>
				</div>
			</div>
		</>
	);
}
