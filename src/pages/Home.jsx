import { Link } from "react-router-dom";


function Home() {
  return (
    <div>

      {/* ================= HERO SECTION ================= */}

      <section className="hero-section">

        <div className="container">

          <div className="row align-items-center min-vh-75">

            <div className="col-md-6">

              <p className="text-primary fw-bold">
                WELCOME TO SHOPEASE
              </p>

              <h1 className="display-4 fw-bold">
                Shop Smart.
                <br />
                Live Better.
              </h1>

              <p className="text-muted mt-3">
                Discover amazing products at the best prices.
                Shop your favourite products from the comfort
                of your home.
              </p>

              <Link
                to="/products"
                className="btn btn-primary px-4 py-2 mt-3"
              >
                Shop Now
              </Link>

            </div>


            <div className="col-md-6 text-center">

              <img
                src="home.jpg"
                alt="Shopping"
                className="img-fluid rounded-4"
              />

            </div>

          </div>

        </div>

      </section>


      {/* ================= ABOUT SECTION ================= */}

      <section className="about-section">

        <div className="container">

          <div className="row align-items-center">

            {/* Image */}

            <div className="col-md-6 mb-4 mb-md-0">

              <img
                src="about.jpg"
                alt="About ShopEase"
                className="img-fluid rounded-4 about-image"
              />

            </div>


            {/* Content */}

            <div className="col-md-6">

              <p className="text-primary fw-bold">
                ABOUT SHOPEASE
              </p>

              <h2 className="fw-bold mb-3">
                Your Favourite Online Shopping
                Destination
              </h2>

              <p className="text-muted">
                ShopEase is your trusted online shopping
                destination where you can discover quality
                products at affordable prices.
              </p>

              <p className="text-muted">
                From fashion and electronics to home
                essentials and accessories, we bring
                everything you need together in one place.
              </p>

              <Link
                to="/products"
                className="btn btn-outline-primary mt-2"
              >
                Explore Products
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* ================= CATEGORIES ================= */}

      <section className="container py-5">

        <div className="text-center mb-4">

          <h2 className="fw-bold">
            Shop By Category
          </h2>

          <p className="text-muted">
            Find products from your favourite categories
          </p>

        </div>


        <div className="row g-4">


          {/* Fashion */}

          <div className="col-md-3">

            <Link
              to="/products?category=Fashion"
              className="text-decoration-none text-dark"
            >

              <div className="category-card text-center p-4">

                <div className="category-icon">
                  👕
                </div>

                <h5>
                  Fashion
                </h5>

              </div>

            </Link>

          </div>


          {/* Electronics */}

          <div className="col-md-3">

            <Link
              to="/products?category=Electronics"
              className="text-decoration-none text-dark"
            >

              <div className="category-card text-center p-4">

                <div className="category-icon">
                  📱
                </div>

                <h5>
                  Electronics
                </h5>

              </div>

            </Link>

          </div>


          {/* Home */}

          <div className="col-md-3">

            <Link
              to="/products?category=Home"
              className="text-decoration-none text-dark"
            >

              <div className="category-card text-center p-4">

                <div className="category-icon">
                  🏠
                </div>

                <h5>
                  Home
                </h5>

              </div>

            </Link>

          </div>


          {/* Accessories */}

          <div className="col-md-3">

            <Link
              to="/products?category=Accessories"
              className="text-decoration-none text-dark"
            >

              <div className="category-card text-center p-4">

                <div className="category-icon">
                  🎒
                </div>

                <h5>
                  Accessories
                </h5>

              </div>

            </Link>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="footer-section">

        <div className="container">

          <div className="row">

            {/* Brand */}

            <div className="col-md-4 mb-4">

              <h4 className="fw-bold">
                ShopEase
              </h4>

              <p>
                Shop smart, discover more and live better.
                Your trusted online shopping destination.
              </p>

            </div>


            {/* Quick Links */}

            <div className="col-md-4 mb-4">

              <h5 className="fw-bold">
                Quick Links
              </h5>

              <Link to="/">
                Home
              </Link>

              <Link to="/products">
                Products
              </Link>

              <Link to="/cart">
                Cart
              </Link>

              <Link to="/login">
                Login
              </Link>

            </div>


            {/* Contact */}

            <div className="col-md-4 mb-4">

              <h5 className="fw-bold">
                Contact Us
              </h5>

              <p>
                📧 support@shopease.com
              </p>

              <p>
                📞 +91 98765 43210
              </p>

              <p>
                📍 Kerala, India
              </p>

            </div>

          </div>


          <hr />


          <div className="text-center">

            <p className="mb-0">
              © 2026 ShopEase. All rights reserved.
            </p>

          </div>

        </div>

      </footer>

    </div>
  );
}

export default Home;