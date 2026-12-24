import { Link } from "react-router";

export default function Header() {
    const weirdo = "../src/assets/ellies-weirdo.png";
    const weirdo2 = "../src/assets/ellies-weirdo-2.png";
    return (
        <header className="header">
            <img className="header-img" src={weirdo} />
            <Link to="/home" className="title-link" >
                <h1 className="title"> Ellie Black's Portfolio </h1>
            </Link>
            <img className="header-img" src={weirdo2} />
        </header>
    ); 
}
