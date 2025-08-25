import logo from "./logo.svg";
import "./App.css";
import Header from "./Nav/Header";
import "./project.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { Route, Routes } from "react-router-dom";
import HomePage from "./HomePage/HomePage";
import LoginPage from "./Feature/LoginPage";
import AdminPage from "./AdminPage/AdminPage";
import AddPage from "./AdminPage/AddPage";
import EditPage from "./AdminPage/EditPage";
import UserStorage from "./HomePage/UserStorage";
function App() {
	return (
		<Routes>
			<Route path="/" element={<HomePage></HomePage>}></Route>
			<Route path="/login" element={<LoginPage></LoginPage>}></Route>
			<Route path="/admin" element={<AdminPage></AdminPage>}></Route>
			<Route path="/add" element={<AddPage></AddPage>}></Route>
			<Route path="/edit/:id" element={<EditPage></EditPage>}></Route>
			<Route path="/storage/:id" element={<UserStorage></UserStorage>}></Route>
		</Routes>
	);
}

export default App;
