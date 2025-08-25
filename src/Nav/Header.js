import { useState } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
export default function Header() {
	const [open, setOpen] = useState(false);
	const toggleDropDown = () => {
		setOpen(!open);
	};

	return (
		<>
			<div className="navbar-header">
				<div className="navbar-inner">
					<div className="navbar-main">
						<div className="navbar-right">
							<a href="">
								<img
									className="image-icon"
									src="https://i.fbcd.co/products/resized/resized-750-500/563d0201e4359c2e890569e254ea14790eb370b71d08b6de5052511cc0352313.jpg"
									alt=""
								/>
							</a>
						</div>
						<div className="navbar-left">
							<div>
								<button className="button-search fade-in-input" onClick={toggleDropDown}>
									{open ? <FaTimes /> : <FaSearch />}
								</button>
								{open && <input placeholder="keyword" className={`input-search ${open ? "fade-in" : "fade-out"}`} type="text" />}
							</div>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
