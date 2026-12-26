import { Link } from "react-router";

export default function Header() {
    // const weirdo = "../src/assets/ellies-weirdo.png";
    // const weirdo2 = "../src/assets/ellies-weirdo-2.png";
    const starman_left = "/ellie-website/src/assets/starman-left.PNG";
    const starman_right = "/ellie-website/src/assets/starman-right.PNG";

    return (
        <header className="header">
            <img className="header-img" src={starman_left} />
            <Link to="/ellie-website/home" className="title-link" >
                <h1 className="title"> Ellie's Portfolio </h1>
            </Link>
            <img className="header-img" src={starman_right} />
        </header>
    ); 
}
