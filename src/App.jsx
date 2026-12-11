import BunAnimation from "./components/BunScrollAnimation.jsx";
import Navbar from "./components/navbar.jsx";
import About from "./components/AboutPage.jsx";
import Products from "./components/Products.jsx";
import Reviews from "./components/Reviews.jsx";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <BunAnimation />
      <Navbar />

      <div className="about-overlap">
        <About />
      </div>

      <section className="next-section">
        <Products />
      </section>

      <section className="reviews-section">
        <Reviews />
      </section>

      <Footer />
    </>
  );
}

export default App;