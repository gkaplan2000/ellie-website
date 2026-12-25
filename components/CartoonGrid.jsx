// import { motion } from "motion/react"; 
import { useState } from 'react';
import Modal from 'react-modal';
// import { apiGet } from '../api/api.js';

// Binds modal to the app root for screen readers
Modal.setAppElement('#root');  

export default function CartoonGrid() {
    const [isOpen, setIsOpen] = useState(false);
    const img_placeholder = "src/assets/ellies-weirdo-2.png";
    const img_placeholder_r2 = "https://pub-f90fdc47008d4c558e60473b14ff3625.r2.dev/starman-left.PNG";

    // const data = apiGet("/objects");
    // console.log(data);

    // let modal_img = "";
    // const handleClick = (id) => {
    //   modal_img = ""
    //   setIsOpen(true);
    // };

    // () => handleClick(instance.id)

    return (
        <>
        <div className="cartoon-list">
            <div className="img-box">

            </div>
            {/* <img className="cartoon-img" onClick={() => handleClick()} id="placeholder" src={img_placeholder} alt="placeholder"/> */}
            <img className="cartoon-img" onClick={() => setIsOpen(true)} id="placeholder" src={img_placeholder} alt="placeholder"/>
            <img className="cartoon-img" onClick={() => setIsOpen(true)} id="placeholder" src={img_placeholder_r2} alt="placeholder"/>

        </div>
        <Modal 
            className = "modal-content"
            isOpen={isOpen} 
            onRequestClose={() => setIsOpen(false)}
            contentLabel="Example Modal"
            overlayClassName="modal-overlay"
        >
            <img className="cartoon-img-modal" id="placeholder-modal" src={img_placeholder} alt="placeholder-modal"/>
            {/* <img className="cartoon-img-modal" id="placeholder-modal" src={modal_img} alt="placeholder-modal"/> */}

        </Modal>
        </>
        
    )
}