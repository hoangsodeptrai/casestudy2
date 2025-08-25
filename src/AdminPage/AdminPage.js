import axios from "axios";
import { useEffect, useState } from "react";
import { URL_ORDERS, URL_PRODUCTS } from "../CONST/URL";
import { useNavigate, useParams } from "react-router-dom";

export default function AdminPage() {
	const [products, setProducts] = useState([]);
	const { id } = useParams();
	const [isAdmin, setIsAdmin] = useState(null);
	const navigate = useNavigate();
	const [orders, setOrders] = useState([]);
	useEffect(() => {
		axios.get(URL_PRODUCTS).then((res) => {
			setProducts(res.data);
		});
		axios.get(URL_ORDERS).then((re) => {
			setOrders(re.data);
		});

		const user = JSON.parse(localStorage.getItem("custumer"));
		if (user?.role === "admin") {
			setIsAdmin(user);
		} else {
			navigate("/");
		}
	}, []);
	function handleDelete(id) {
		axios.delete(`${URL_PRODUCTS}/${id}`).then(() => {
			alert("Xoá");
			setProducts(products.filter((p) => p.id !== id));
		});
	}
	function handleCancelled(ordersId) {
		axios.patch(`${URL_ORDERS}/${ordersId}`, { status: "cancelled" }).then(() => {
			setOrders((pre) => pre.map((or) => (or?.id === ordersId ? { ...or, status: "cancelled" } : or)));
		});
	}
	function handleScucess(ordersId) {
		const order = orders.find((o) => o.id === ordersId);
		if (!order) return;
		axios.patch(`${URL_ORDERS}/${ordersId}`, { status: "success" }).then(() => {
			order.items.forEach((item) => {
				const product = products.find((p) => p.id === item.productId);
				if (product) {
					const newStock = Math.max(product.stock - item.quantity, 0);
					axios.patch(`${URL_PRODUCTS}/${product.id}`, { stock: newStock }).then(() => {
						setProducts((prev) => prev.map((p) => (p.id === product.id ? { ...p, stock: newStock } : p)));
					});
				}
			});
			setOrders((prev) => prev.map((or) => (or?.id === ordersId ? { ...or, status: "scucess" } : or)));
			window.location.reload();
		});
	}
	function handleDeleteOrder(id) {
		axios.delete(`${URL_ORDERS}/${id}`).then(() => {
			alert("Xoá");
			setOrders(orders.filter((or) => or.id !== id));
		});
	}
	return (
		<>
			{isAdmin && (
				<div style={{ width: "100%", height: "100%" }}>
					<div>
						<button onClick={() => navigate("/")}>Back</button>
						<button onClick={() => navigate("/add")} style={{ marginLeft: "5px" }}>
							Thêm sản phẩm
						</button>
						<h2>Tổng có : {products.length} sản phẩm</h2>
					</div>
					<table style={{ marginTop: "30px" }} class="table table-bordered table-striped w-100">
						<thead>
							<tr>
								<th scope="col">ID</th>
								<th scope="col">Tên</th>
								<th scope="col">Description</th>
								<th scope="col">Price</th>
								<th scope="col">Stock</th>
								<th scope="col">createBy</th>
								<th scope="col">Feature</th>
							</tr>
						</thead>
						{products.map((p, index) => (
							<tbody>
								<tr>
									<th scope="row">{p.id}</th>
									<td>{p.name}</td>
									<td>{p.description}</td>
									<td>{p.price.toLocaleString("vi-VN")}</td>
									<td>{p.stock}</td>
									<td>{p.createdBy}</td>
									<td>
										<button onClick={() => navigate(`/edit/${p.id}`)}>Sửa</button>
										<button onClick={() => handleDelete(p.id)}>Xoá</button>
									</td>
								</tr>
							</tbody>
						))}
					</table>{" "}
					<br />
					<table style={{ marginTop: "30px" }} class="table table-bordered table-striped w-100">
						<thead>
							<tr>
								<th scope="col">ID</th>
								<th scope="col">Tên</th>
								<th scope="col">Tên sản phẩm</th>
								<th scope="col">Số lượng</th>
								<th scope="col">Trạng Thái</th>
								<th scope="col">Edit</th>
							</tr>
						</thead>
						{orders.map((order, index) => (
							<tbody>
								<tr>
									<th scope="row">{index}</th>
									<td>{order.userId}</td>
									<td>{order.items.map((prdId) => prdId.productId)}</td>
									<td>{order.items.map((quan) => quan.quantity)}</td>
									<td>{order.status}</td>
									<td>
										<button onClick={() => handleCancelled(order.id)}>Cancelled</button>
										<button onClick={() => handleScucess(order.id)}>Scucess</button>

										<button onClick={() => handleDeleteOrder(order.id)}>Delete</button>
									</td>
								</tr>
							</tbody>
						))}
					</table>
				</div>
			)}
		</>
	);
}
