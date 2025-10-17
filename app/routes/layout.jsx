import { Outlet } from "react-router";
import TopMenu from "../components/top-menu";

export default function Layout(){
    return (
        <>
            <header>
                <TopMenu/>
            </header>
            <main className="mx-[20px] mb-[100px] max-w-[1000px]">
                <Outlet/>
            </main>
            
        </>
    )
}