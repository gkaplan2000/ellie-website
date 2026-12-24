// import { Link } from "react-router";
import { motion } from "motion/react"; 

export default function Homepage() {
    // const star_placeholder_url = "https://img.magnific.com/free-vector/star-cartoon-style_78370-3904.jpg?semt=ais_hybrid&w=740&q=80";
    const star_placeholder = "../src/assets/star.png";
    const star_width = 200;

    const jitter_animation = {
        x: [0, -2, 2, -2, 2, 0, 2, -2, 2, -2, 0],
        y: [0, 2, -2, 2, -2, 0, -2, 2, -2, 2, 0],
        rotate: [0, -1, 1, -1, 1, 0],
    };
    const transition_params = {
        duration: 0.4,
        repeat: Infinity,
        repeatType: "loop",
        // ease: "linear",
    };

    
    return (
        <div className="home-container">
            <ul className="star-list">
                <motion.li className="cartoons-star star-container" whileHover={{ scale: 1.2 }}> 
                    <img className="star-image" src={star_placeholder} alt= "star link"  width={star_width} />
                    <div class="overlay-text">Scale Up</div>
                </motion.li>
                <motion.li className="comics-star star-container" whileHover={jitter_animation} transition={transition_params}>
                    <img className="star-image" src={star_placeholder} alt="star link" width={star_width} />
                    <div class="overlay-text">Jitter</div>
                </motion.li>
                <motion.li className="game-design-star star-container" whileHover={jitter_animation} transition={transition_params}>
                    <img className="star-image" src={star_placeholder} alt="star link"  width={star_width} />
                </motion.li>
                <motion.li className="video-star star-container" whileHover={jitter_animation} transition={transition_params}>
                    <img  className="star-image"src={star_placeholder} alt="star link"  width={star_width} />
                </motion.li>
                <motion.li className="other-star star-container" whileHover={jitter_animation} transition={transition_params}>
                    <img  className="star-image"src={star_placeholder} alt="star link" width={star_width} />
                </motion.li> 
                
            </ul>
        </div>
    );
}
