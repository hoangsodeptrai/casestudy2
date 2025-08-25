import { useEffect, useState } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import { URL_PRODUCTS } from "../CONST/URL";
import axios from "axios";
import { useNavigate } from "react-router-dom";
export default function HomePage() {
	const [open, setOpen] = useState(false);
	const toggleDropDown = () => {
		setOpen(!open);
	};
	const [products, setProducts] = useState([]);
	const [search, setSearch] = useState("");
	const [filterProducts, setFilterProducts] = useState([]);
	const [isAdmin, setIsAdmin] = useState(null);
	const [isUser, setIsUser] = useState(null);
	const navigate = useNavigate();
	useEffect(() => {
		axios.get(URL_PRODUCTS).then((res) => {
			setProducts(res.data);
			setFilterProducts(res.data);
		});
	}, []);
	useEffect(() => {
		const user = JSON.parse(localStorage.getItem("custumer"));
		if (user?.role === "admin") {
			setIsAdmin(user);
		} else if (user?.id) {
			setIsUser(user);
		} else {
			navigate("/login");
		}
	}, []);
	function handleLogOut() {
		localStorage.removeItem("custumer");
		navigate("/login");
	}
	function handleSearch() {
		const filter = products.filter((item) => item.name.toLowerCase().includes(search.toLowerCase()));
		setFilterProducts(filter);
	}
	const handleEnter = (e) => {
		if (e.key === "Enter") {
			handleSearch();
		}
	};
	function handleViewProduct(filterProducts) {
		console.log("Xem chi tiết", filterProducts);
		navigate(`/storage/${filterProducts.id}`);
	}
	return (
		<>
			<div className="navbar-header">
				<div className="navbar-inner">
					<div className="navbar-main">
						<div className="navbar-right">
							{isAdmin && (
								<a href="/admin">
									<img
										className="image-icon"
										src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVBhG1ne5RQr2yccc0XRaYFY8l8JIdsUlwKg&s"
										alt=""
									/>
								</a>
							)}
						</div>
						<div className="navbar-left">
							<div>
								<button className="button-search fade-in-input" onClick={toggleDropDown}>
									{open ? <FaTimes /> : <FaSearch />}
								</button>

								{open && (
									<input
										placeholder="keyword"
										value={search}
										onChange={(e) => setSearch(e.target.value)}
										className={`input-search ${open ? "fade-in" : "fade-out"}`}
										type="text"
										onKeyDown={handleEnter}
									/>
								)}
								<button style={{ marginLeft: "15px", background: "none", position: "fixed", bottom: "40px" }} onClick={handleLogOut}>
									LogOut
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
			{/*chia */}
			<div className="main-contain"></div>
			<div className="main-page">
				{filterProducts.map((p) => (
					<div className="item" onClick={() => handleViewProduct(p)}>
						<li className="prd-item">Tên : {p.name}</li>
						<li className="prd-item">Thông Tin : {p.description}</li>
						<li className="prd-item">Giá : {p.price.toLocaleString("vi-VN")} đ</li>
						<li className="prd-item">Còn : {p.stock} sản phẩm</li>
						<div className="overlay">{p.name}</div>
					</div>
				))}
			</div>
		</>
	);
}
