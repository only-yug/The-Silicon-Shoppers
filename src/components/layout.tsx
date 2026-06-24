import Navbar from "./navbar.tsx";
import {Outlet} from "react-router-dom"
import {useSelector} from "react-redux";
import LoginForm from "./LoginForm.tsx";
import type {RootState} from "../store/AppStore.tsx";
import {useEffect, useState} from "react";
import Footer from "./footer.tsx";
const Layout = () => {
    const isModalOpen = useSelector((state: RootState) => state.auth.isLoginModalOpen);
    const [categories, setCategories] = useState([]);
    const fetchCategories =async ()=>{
        const res= await fetch("https://dummyjson.com/products/categories");
        const json = await res.json();
        return json;
    }
    useEffect(() => {
        const loadCategories = async () => {
            const data = await fetchCategories()
            setCategories(data)
        }

        loadCategories()
    },[])
    return (
        <>
            <div className="flex flex-col min-h-screen bg-gray-50">
                <Navbar categories={categories} />
                {isModalOpen && <LoginForm />}
                
                <main className="flex-grow w-full">
                    <Outlet/>
                </main>
                
                <Footer/>
            </div>
        </>
    )
}
export default Layout