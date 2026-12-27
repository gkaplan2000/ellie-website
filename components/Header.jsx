import { Link } from "react-router";

export default function Header() {
    // const weirdo = "../src/assets/ellies-weirdo.png";
    // const weirdo2 = "../src/assets/ellies-weirdo-2.png";
    const starman_left = `${import.meta.env.BASE_URL}src/assets/starman-left.PNG`;
    const starman_right = `${import.meta.env.BASE_URL}src/assets/starman-right.PNG`;

    return (
        <header className="header">
            <img className="header-img" src={starman_left} />
            <Link to={`${import.meta.env.BASE_URL}home`} className="title-link" >
                <h1 className="title"> Ellie's Portfolio </h1>
            </Link>
            <img className="header-img" src={starman_right} />
        </header>
    ); 
}
