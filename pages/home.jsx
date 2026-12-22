import Header from '../components/Header.jsx';
import Homepage from '../components/Homepage.jsx';
// import Footer from '../components/Footer.jsx';


export default function Home() {

  return (
    <div className='home-container'>
      <Header />
      <Homepage />
    </div>

    // <div className="home-page">
    //   <Header />
    //   <Homepage />
    //   <Footer />
    // </div>
  );
}