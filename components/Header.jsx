import { Link } from "react-router";

export default function Header() {
    const ellie_pic_url = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDxIUNVDcwA4h18GAi93z5PEpc93ztU3ntUXtxjEpX1A&s";
    return (
        <header className="header">
            <Link to="/home">
            <img src={ellie_pic_url} alt="ellie-profile-pic" className="header-logo" />
            </Link>
            <p> Ellie Black</p>
            <p> Check out my portfolio! </p>



            {/* <div className="home-header-actions">
            <Link to="/profile" className="home-profile-link">
            </Link>
            </div> */}
        </header>
    );
}
