// import { motion } from "motion/react"; 

export default function CartoonGrid() {
    const img_placeholder = "src/assets/ellies-weirdo-2.png";
    return (
        <div className="cartoons-list">
            <img id="myImg" src={img_placeholder} alt="placeholder"/>

            {/* <!-- The Modal --> */}
            <div id="myModal" className="modal">

                {/* <!-- The Close Button --> */}
                <span className="close">&times;</span>

                {/* <!-- Modal Content (The Image) --> */}
                <img className="modal-content" id="img01" />

                {/* <!-- Modal Caption (Image Text) --> */}
                <div id="caption"></div>
            </div>
        </div>
    )
}