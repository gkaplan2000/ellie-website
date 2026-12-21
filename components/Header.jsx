import { Link } from "react-router";

export default function Header() {
    const weirdo = "../src/assets/ellies-weirdo.png";
    const weirdo2 = "../src/assets/ellies-weirdo-2.png";
    return (
        <header className="header">
            <img src={weirdo} height="150" />
            <Link to="/home" className="title-link" >
                <h1 className="title"> Ellie Black's Portfolio </h1>
            </Link>
            <img src={weirdo2} height="150" />

            {/* <div className="home-header-actions">
            <Link to="/profile" className="home-profile-link">
            </Link>
            </div> */}
        </header>
    ); 
}
