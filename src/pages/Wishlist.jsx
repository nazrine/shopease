import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

function Wishlist() {

    const {
        wishlist,
        removeFromWishlist
    } = useContext(WishlistContext);
    const { addToCart } = useContext(CartContext);

    return (

        <div className="container py-5">

            <h2 className="fw-bold mb-4">
                My Wishlist ❤️
            </h2>


            {wishlist.length === 0 ? (

                <div className="text-center py-5">

                    <h5>
                        Your wishlist is empty
                    </h5>

                    <Link
                        to="/products"
                        className="btn btn-primary mt-3"
                    >
                        Browse Products
                    </Link>

                </div>

            ) : (

                <div className="row">

                    {wishlist.map((product) => (

                        <div
                            className="col-md-4 mb-4"
                            key={product.id}
                        >

                            <div className="card h-100 shadow-sm">

                                <img
                                    src={product.image}
                                    className="card-img-top"
                                    alt={product.name}
                                />

                                <div className="card-body">

                                    <h5 className="fw-bold">
                                        {product.name}
                                    </h5>

                                    <p>
                                        ₹{product.price}
                                    </p>


                                    <Link
                                        to={`/products/${product.id}`}
                                        className="btn btn-primary me-2"
                                    >
                                        View
                                    </Link>

                                    <button
                                        className="btn btn-success me-2"
                                        onClick={() => {

                                            addToCart(product);

                                            alert("Added to cart!");

                                        }}
                                    >
                                        Add to Cart
                                    </button>

                                    <button
                                        className="btn btn-outline-danger"
                                        onClick={() =>
                                            removeFromWishlist(product.id)
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default Wishlist;