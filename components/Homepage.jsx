// import { Link } from "react-router";
import { motion } from "motion/react"; 

export default function Homepage() {
    // const star_placeholder_url = "https://img.magnific.com/free-vector/star-cartoon-style_78370-3904.jpg?semt=ais_hybrid&w=740&q=80";
    const star_placeholder = "../src/assets/star.png";
    const star_width = 200;

    
    return (
        <div className="home-container">
            <ul className="star-list">
                <li className="cartoons-star star-container"> 
                    <motion.img className="star-image" src={star_placeholder} alt= "star link"  width={star_width} whileHover={{ scale: 1.2 }}/>
                </li>
                <li className="comics-star star-container" >
                    <img className="star-image" src={star_placeholder} alt="star link" width={star_width} />
                </li>
                <li className="game-design-star star-container">
                    <img className="star-image" src={star_placeholder} alt="star link"  width={star_width} />
                </li>
                <li className="video-star star-container">
                    <img  className="star-image"src={star_placeholder} alt="star link"  width={star_width} />
                </li>
                <li className="other-star star-container" >
                    <img  className="star-image"src={star_placeholder} alt="star link" width={star_width} />
                </li> 
                
            </ul>
        </div>
    );
}
