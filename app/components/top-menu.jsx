import { Link } from "react-router";

export default function TopMenu(){
    return (
        <nav className="bg-black text-white flex items-center px-[20px] py-[10px] gap-[20px]">
            <Link to="/">Главная</Link>
            <Link to="/somepage">Какая-то страница</Link>
            <Link to="/elsepage">Еще страница</Link>
        </nav>
    )
}