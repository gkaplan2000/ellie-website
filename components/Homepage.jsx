import { Link } from "react-router";
import { motion } from "motion/react"; 

export default function Homepage() {
    // const star_placeholder_url = "https://img.magnific.com/free-vector/star-cartoon-style_78370-3904.jpg?semt=ais_hybrid&w=740&q=80";
    // const star_placeholder = "../src/assets/star.png";
    const ellie_star = `${import.meta.env.BASE_URL}src/assets/ellie-star.PNG`;
    const star_width = 400;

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
            <ul className="star-list">
                <motion.li className="cartoons-star star-container" whileHover={jitter_animation} transition={transition_params}> 
                    <Link to={`${import.meta.env.BASE_URL}cartoons`}>
                        <img className="star-image" src={ellie_star} alt= "star link"  width={star_width} />
                    </Link>
                    <div className="overlay-text">Cartoons</div>
                </motion.li>
                <motion.li className="comics-star star-container" whileHover={jitter_animation} transition={transition_params}>
                    <img className="star-image" src={ellie_star} alt="star link" width={star_width} />
                    <div className="overlay-text">Comics</div>
                </motion.li>
                <motion.li className="game-design-star star-container" whileHover={jitter_animation} transition={transition_params}>
                    <img className="star-image" src={ellie_star} alt="star link"  width={star_width} />
                    <div className="overlay-text">Game Design</div>
                </motion.li>
                <motion.li className="video-star star-container" whileHover={jitter_animation} transition={transition_params}>
                    <img  className="star-image"src={ellie_star} alt="star link"  width={star_width} />
                    <div className="overlay-text">Video</div>
                </motion.li>
                <motion.li className="other-star star-container" whileHover={jitter_animation} transition={transition_params}>
                    <img  className="star-image"src={ellie_star} alt="star link" width={star_width} />
                    <div className="overlay-text">Other</div>
                </motion.li> 
            </ul>
    );
}
