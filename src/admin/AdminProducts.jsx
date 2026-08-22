import { useState } from "react";
import productsData from "../data/products.json";
import AdminNavbar from "../components/AdminNavbar";

function AdminProducts() {

  const [products, setProducts] = useState(() => {

    const savedProducts =
      JSON.parse(localStorage.getItem("products"));

    return savedProducts || productsData;

  });

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");


  const deleteProduct = (id) => {

    const updatedProducts = products.filter(
      (product) => product.id !== id
    );

    setProducts(updatedProducts);

    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );
  };


  const handleSubmit = (e) => {

    e.preventDefault();

    if (editingProduct) {

      const updatedProducts = products.map((product) =>
        product.id === editingProduct.id
          ? {
            ...product,
            name: name,
            category: category,
            price: Number(price),
            description: description,
            image: image
          }
          : product
      );

      setProducts(updatedProducts);

      setEditingProduct(null);

      alert("Product updated successfully!");

    } else {

      const newProduct = {
        id: Date.now(),
        name: name,
        category: category,
        price: Number(price),
        description: description,
        image: image
      };

      const updatedProducts = [
        ...products,
        newProduct
      ];

      setProducts(updatedProducts);

      localStorage.setItem(
        "products",
        JSON.stringify(updatedProducts)
      );

      alert("Product added successfully!");
    }

    // Clear form

    setName("");
    setCategory("");
    setPrice("");
    setDescription("");
    setImage("");

    setShowForm(false);
  };


  return (
    <>
      <AdminNavbar />

      <div className="container py-5">

        {/* Header */}

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2 className="fw-bold">
            Manage Products
          </h2>

          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            + Add Product
          </button>

        </div>


        {/* Add Product Form */}

        {showForm && (

          <div className="card shadow-sm border-0 p-4 mb-5">

            <h4 className="fw-bold mb-4">
              {editingProduct
                ? "Edit Product"
                : "Add New Product"}
            </h4>


            <form onSubmit={handleSubmit}>

              <div className="row">


                {/* Name */}

                <div className="col-md-6 mb-3">

                  <label className="form-label">
                    Product Name
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value)
                    }
                    placeholder="Enter product name"
                    required
                  />

                </div>


                {/* Category */}

                <div className="col-md-6 mb-3">

                  <label className="form-label">
                    Category
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value)
                    }
                    placeholder="Enter category"
                    required
                  />

                </div>


                {/* Price */}

                <div className="col-md-6 mb-3">

                  <label className="form-label">
                    Price
                  </label>

                  <input
                    type="number"
                    className="form-control"
                    value={price}
                    onChange={(e) =>
                      setPrice(e.target.value)
                    }
                    placeholder="Enter price"
                    required
                  />

                </div>


                {/* Image */}

                <div className="col-md-6 mb-3">

                  <label className="form-label">
                    Image URL
                  </label>

                  <input
                    type="text"
                    className="form-control"
                    value={image}
                    onChange={(e) =>
                      setImage(e.target.value)
                    }
                    placeholder="Enter image URL"
                    required
                  />

                </div>


                {/* Description */}

                <div className="col-12 mb-3">

                  <label className="form-label">
                    Description
                  </label>

                  <textarea
                    className="form-control"
                    rows="3"
                    value={description}
                    onChange={(e) =>
                      setDescription(e.target.value)
                    }
                    placeholder="Enter product description"
                    required
                  />

                </div>


              </div>


              <button
                type="submit"
                className="btn btn-success"
              >
                {editingProduct
                  ? "Update Product"
                  : "Add Product"}
              </button>


              <button
                type="button"
                className="btn btn-secondary ms-2"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>

            </form>

          </div>

        )}


        {/* Product Table */}

        <div className="table-responsive">

          <table className="table table-bordered align-middle">

            <thead className="table-dark">

              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>

            </thead>


            <tbody>

              {products.map((product) => (

                <tr key={product.id}>

                  <td>

                    <img
                      src={product.image}
                      alt={product.name}
                      width="70"
                      height="70"
                      className="rounded"
                      style={{
                        objectFit: "cover"
                      }}
                    />

                  </td>


                  <td>
                    {product.name}
                  </td>


                  <td>
                    {product.category}
                  </td>


                  <td>
                    ₹{product.price}
                  </td>


                  <td>

                    <button
                      className="btn btn-warning btn-sm me-2"
                      onClick={() => {
                        setEditingProduct(product);

                        setName(product.name);
                        setCategory(product.category);
                        setPrice(product.price);
                        setDescription(product.description);
                        setImage(product.image);

                        setShowForm(true);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        deleteProduct(product.id)
                      }
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
}

export default AdminProducts;