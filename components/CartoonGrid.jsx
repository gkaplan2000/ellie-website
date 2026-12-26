// import { motion } from "motion/react"; 
import Modal from 'react-modal';
import { useState, useEffect } from 'react';


// import { apiGet } from '../api/api.js';

// Binds modal to the app root for screen readers
Modal.setAppElement('#root');  

export default function CartoonGrid() {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isOpen, setIsOpen] = useState(false);
    const [modalImg, setModalImg] = useState(null);

    const BUCKET_URL = "https://pub-f90fdc47008d4c558e60473b14ff3625.r2.dev/";
    const img_placeholder = "/ellie-website/src/assets/ellies-weirdo-2.png";
    // const img_placeholder_r2 = "../src/assets/ellies-weirdo-2.png";
    const img_placeholder_r2 = "https://pub-f90fdc47008d4c558e60473b14ff3625.r2.dev/starman-left.PNG";

    useEffect(() => {

        async function fetchData() {
            try {
                setLoading(true);
                const response = await fetch('/ellie-website/public/data/response.json');
                if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
                
                const result = await response.json();
                setData(result);
            } catch (err) {
                if (err.name !== 'AbortError') {
                setError(err.message);
                }
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []); 

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    // console.log(Array.isArray(img_names));
    // console.log(img_names[0]);

    // let img_links = [];
    // for (const img_name of img_names){
    //     img_links.push(`${BUCKET_URL}${img_name}`)
    // }

    // console.log(img_links);

    const handleClick = (img_name) => {
      setModalImg(`${BUCKET_URL}${img_name}`);
      setIsOpen(true);
    };

    // () => handleClick(instance.id)

    return (
        <>
            <div className="cartoon-list">
                {data.map((img_name) => (
                    <div className="img-box" key={`${img_name}`}>
                        <img className="cartoon-img" onClick={() => handleClick(img_name)} id="placeholder" src={`${BUCKET_URL}${img_name}`} alt={`${img_name}`}/>
                    </div>
                ))}
            </div>
            <Modal 
                className = "modal-content"
                isOpen={isOpen} 
                onRequestClose={() => setIsOpen(false)}
                contentLabel="Example Modal"
                overlayClassName="modal-overlay"
            >
                <img className="cartoon-img-modal" id="placeholder-modal" src={modalImg} alt="placeholder-modal"/>
            </Modal>
        </>
        
    )
}