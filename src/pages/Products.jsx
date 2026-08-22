import {
  useContext,
  useState,
  useEffect
} from "react";

import {
  Link,
  useNavigate,
  useSearchParams
} from "react-router-dom";


import productsData from "../data/products.json";

import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

import { WishlistContext } from "../context/WishlistContext";

function Products() {
  const { user } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);

  const [search, setSearch] = useState("");

  const [searchParams] = useSearchParams();

  const urlCategory = searchParams.get("category");
  const [products, setProducts] = useState([]);

useEffect(() => {

  const savedProducts =
    JSON.parse(localStorage.getItem("products"));

   setProducts(
    savedProducts || productsData)

}, []);

const [category, setCategory] = useState("All");

useEffect(() => {

  const urlCategory =
    searchParams.get("category");

  setCategory(urlCategory || "All");

  setCurrentPage(1);

}, [searchParams]);

  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 6;
  const {
    wishlist,
    addToWishlist,
    removeFromWishlist
  } = useContext(WishlistContext);

  const navigate = useNavigate();

  const handleAddToCart = (product) => {

    if (!user) {
      alert("Please login to add products to cart");
      navigate("/login");
      return;
    }

    addToCart(product);

    alert("Product added to cart!");
  };
  const filteredProducts = products.filter(
    (product) => {

      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(search.toLowerCase());


      const matchesCategory =
        category === "All" ||
        product.category === category;


      return (
        matchesSearch &&
        matchesCategory
      );

    }
  );
  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const startIndex =
    (currentPage - 1) * productsPerPage;

  const currentProducts =
    filteredProducts.slice(
      startIndex,
      startIndex + productsPerPage
    );
  return (
    <div className="container py-5">

      <div className="text-center mb-5">
        <h1 className="fw-bold">Our Products</h1>
        <p className="text-muted">
          Discover our latest products
        </p>
      </div>
      <div className="row mb-4">

        {/* Search */}

        <div className="col-md-8">

          <input
            type="text"
            className="form-control"
            placeholder="Search products..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setCurrentPage(1);
            }

            }
          />

        </div>


        {/* Category */}

        <div className="col-md-4">

          <select
            className="form-select"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value)
              setCurrentPage(1);
            }

            }
          >

            <option value="All">
              All Categories
            </option>

            <option value="Fashion">
              Fashion
            </option>

            <option value="Electronics">
              Electronics
            </option>

             <option value="Home">
    Home
  </option>

            <option value="Shoes">
              Shoes
            </option>

            <option value="Accessories">
              Accessories
            </option>

          </select>

        </div>

      </div>

      <div className="row g-4">

        {currentProducts.map((product) => (
          <div className="col-lg-3 col-md-6" key={product.id}>

            <div className="card product-card h-100">

              <img
                src={product.image}
                className="card-img-top product-image"
                alt={product.name}
              />

              <div className="card-body">

                <small className="text-primary">
                  {product.category}
                </small>

                <h5 className="card-title mt-2">
                  {product.name}
                </h5>

                <p className="card-text text-muted">
                  {product.description}
                </p>

                <h5 className="fw-bold">
                  ₹{product.price}
                </h5>

                <Link
                  to={`/products/${product.id}`}
                  className="btn btn-outline-primary w-100 mt-2"
                >
                  View Details
                </Link>

                <button
                  onClick={() => handleAddToCart(product)}
                  className="btn btn-primary w-100 mt-2"
                >
                  Add to Cart
                </button>
                <button
                  className="btn btn-outline-danger"
                  onClick={() => {

                    const exists = wishlist.some(
                      (item) => item.id === product.id
                    );

                    if (exists) {
                      removeFromWishlist(product.id);
                    } else {
                      addToWishlist(product);
                    }

                  }}
                >
                  {
                    wishlist.some(
                      (item) => item.id === product.id
                    )
                      ? "❤️"
                      : "♡"
                  }
                </button>

              </div>

            </div>

          </div>
        ))}

        <div className="d-flex justify-content-center mt-4">

          <button
            className="btn btn-outline-primary me-2"
            disabled={currentPage === 1}
            onClick={() =>
              setCurrentPage(currentPage - 1)
            }
          >
            Previous
          </button>


          {Array.from(
            { length: totalPages },
            (_, index) => (

              <button
                key={index}
                className={`btn me-2 ${currentPage === index + 1
                  ? "btn-primary"
                  : "btn-outline-primary"
                  }`}
                onClick={() =>
                  setCurrentPage(index + 1)
                }
              >
                {index + 1}
              </button>

            )
          )}


          <button
            className="btn btn-outline-primary"
            disabled={currentPage === totalPages}
            onClick={() =>
              setCurrentPage(currentPage + 1)
            }
          >
            Next
          </button>

        </div>

      </div>

    </div>
  );
}

export default Products;