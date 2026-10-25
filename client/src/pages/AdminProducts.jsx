import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/admin-products.css";

import {
  getAdminProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/api";


function AdminProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showModal, setShowModal] = useState(false);

  const [editingProduct, setEditingProduct] =
    useState(null);

  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  const [formData, setFormData] = useState({
  name: "",
  category: "",
  description: "",
  composition: "",
  dosageForm: "",
  packaging: "",
  image: null,
});

const [imagePreview, setImagePreview] = useState("");


  // ==========================================
  // LOAD PRODUCTS
  // ==========================================

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAdminProducts();

      setProducts(data.products || []);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    loadProducts();
  }, []);


  // ==========================================
  // INPUT CHANGE
  // ==========================================

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
  const file = e.target.files[0];

  if (!file) {
    return;
  }

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (!allowedTypes.includes(file.type)) {
    setFormError(
      "Only JPG, PNG and WebP images are allowed."
    );

    e.target.value = "";
    return;
  }

  const maxSize = 5 * 1024 * 1024;

  if (file.size > maxSize) {
    setFormError(
      "Image size must be less than 5 MB."
    );

    e.target.value = "";
    return;
  }

  setFormError("");

  // Store ACTUAL FILE for upload
  setFormData((prev) => ({
    ...prev,
    image: file,
  }));

  // Store preview URL separately
  const previewUrl = URL.createObjectURL(file);

  setImagePreview(previewUrl);
};


  // ==========================================
  // OPEN ADD MODAL
  // ==========================================

  const handleAddProduct = () => {
    setEditingProduct(null);

    setFormData({
      name: "",
      category: "",
      description: "",
      composition: "",
      dosageForm: "",
      packaging: "",
      image: null,
    });

    setImagePreview("");

    setFormError("");

    setShowModal(true);
  };


  // ==========================================
  // OPEN EDIT MODAL
  // ==========================================

 const handleEditProduct = (product) => {
  setEditingProduct(product);

  setFormData({
    name: product.name || "",
    category: product.category || "",
    description: product.description || "",
    composition: product.composition || "",
    dosageForm: product.dosageForm || "",
    packaging: product.packaging || "",
    image: null,
  });

  setImagePreview(
    product.image
      ? `http://localhost:5000${product.image}`
      : ""
  );

  setFormError("");
  setShowModal(true);
};


  // ==========================================
  // SAVE PRODUCT
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setFormError("");

    if (
      !formData.name ||
      !formData.category ||
      !formData.description
    ) {
      setFormError(
        "Name, category and description are required."
      );

      return;
    }


    try {
      setSaving(true);

      if (editingProduct) {

        const data = await updateProduct(
          editingProduct._id,
          formData
        );

        setProducts((prev) =>
          prev.map((product) =>
            product._id === editingProduct._id
              ? data.product
              : product
          )
        );

      } else {

        const data = await createProduct(
          formData
        );

        setProducts((prev) => [
          data.product,
          ...prev,
        ]);

      }


      setShowModal(false);
      setEditingProduct(null);

      setFormData({
        name: "",
        category: "",
        description: "",
        composition: "",
        dosageForm: "",
        packaging: "",
        image: null,
      });

      setImagePreview("");

    } catch (error) {
      setFormError(error.message);
    } finally {
      setSaving(false);
    }
  };


  // ==========================================
  // DELETE PRODUCT
  // ==========================================

  const handleDeleteProduct = async (product) => {

    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );

    if (!confirmed) {
      return;
    }


    try {

      await deleteProduct(product._id);

      setProducts((prev) =>
        prev.filter(
          (item) => item._id !== product._id
        )
      );

    } catch (error) {

      alert(error.message);

    }
  };


  return (
    <div className="admin-products-page">


      {/* =====================================
          HEADER
      ====================================== */}

      <header className="admin-products-header">

        <div>

          <h1>
            Product Management
          </h1>

          <p>
            Manage Jivanta-Lifesciences
            pharmaceutical products.
          </p>

        </div>


        <div className="admin-products-header-actions">

          <button
            className="back-button"
            onClick={() =>
              navigate("/admin")
            }
          >
            Back to Dashboard
          </button>


          <button
            className="add-product-button"
            onClick={handleAddProduct}
          >
            + Add Product
          </button>

        </div>

      </header>


      {/* =====================================
          CONTENT
      ====================================== */}

      <main className="admin-products-content">


        <div className="products-summary">

          <div>

            <span>
              TOTAL PRODUCTS
            </span>

            <strong>
              {products.length}
            </strong>

          </div>

        </div>


        {/* =====================================
            LOADING
        ====================================== */}

        {loading && (

          <div className="admin-products-message">
            Loading products...
          </div>

        )}


        {/* =====================================
            ERROR
        ====================================== */}

        {error && (

          <div className="admin-products-error">
            {error}
          </div>

        )}


        {/* =====================================
            TABLE
        ====================================== */}

        {!loading &&
          !error && (

            <div className="admin-products-table-container">

              <table className="admin-products-table">

                <thead>
  <tr>
    <th>#</th>
    <th>Product</th>
    <th>Category</th>
    <th>Description</th>
    <th>Dosage Form</th>
    <th>Packaging</th>
    <th>Status</th>
    <th>Actions</th>
  </tr>
</thead>


                <tbody>

                  {products.length === 0 ? (

                    <tr>

                      <td
                        colSpan="8"
                        className="admin-no-products"
                      >
                        No products found.
                      </td>

                    </tr>

                  ) : (

                    products.map(
                      (product, index) => (

                        <tr
                          key={product._id}
                        >

                          <td>
                            {index + 1}
                          </td>


                          <td>

                            <div className="admin-product-name">

                              <strong>
                                {product.name}
                              </strong>

                              {product.composition && (

                                <span>
                                  {product.composition}
                                </span>

                              )}

                            </div>

                          </td>


                          <td>
  {product.category}
</td>

<td className="admin-product-description">
  {product.description || "—"}
</td>

<td>
  {product.dosageForm || "—"}
</td>


                          <td>
                            {product.packaging ||
                              "—"}
                          </td>


                          <td>

                            <span
                              className={
                                product.isActive
                                  ? "product-status active"
                                  : "product-status inactive"
                              }
                            >
                              {product.isActive
                                ? "Active"
                                : "Inactive"}
                            </span>

                          </td>


                          <td>

                            <div className="admin-product-actions">

                              <button
                                className="product-edit-button"
                                onClick={() =>
                                  handleEditProduct(
                                    product
                                  )
                                }
                              >
                                Edit
                              </button>


                              <button
                                className="product-delete-button"
                                onClick={() =>
                                  handleDeleteProduct(
                                    product
                                  )
                                }
                              >
                                Delete
                              </button>

                            </div>

                          </td>

                        </tr>

                      )
                    )

                  )}

                </tbody>

              </table>

            </div>

          )}

      </main>


      {/* =====================================
          ADD / EDIT MODAL
      ====================================== */}

      {showModal && (

        <div className="admin-product-overlay">

          <div className="admin-product-modal">


            <div className="admin-product-modal-header">

              <div>

                <h2>
                  {editingProduct
                    ? "Edit Product"
                    : "Add New Product"}
                </h2>

                <p>
                  {editingProduct
                    ? "Update product information."
                    : "Add a pharmaceutical product to your portfolio."}
                </p>

              </div>


              <button
                className="admin-product-close"
                onClick={() => {
                  setShowModal(false);
                  setEditingProduct(null);
                  setFormError("");
                }}
              >
                ×
              </button>

            </div>


            <form
              onSubmit={handleSubmit}
              className="admin-product-form"
            >


              <div className="admin-product-form-group">

                <label>
                  Product Name *
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter product name"
                  value={formData.name}
                  onChange={handleInputChange}
                />

              </div>


              <div className="admin-product-form-group">

                <label>
                  Category *
                </label>

                <input
                  type="text"
                  name="category"
                  placeholder="e.g. Tablets, Capsules"
                  value={formData.category}
                  onChange={handleInputChange}
                />

              </div>


              <div className="admin-product-form-group">

                <label>
                  Description *
                </label>

                <textarea
                  name="description"
                  rows="4"
                  placeholder="Enter product description"
                  value={formData.description}
                  onChange={handleInputChange}
                />

              </div>


              <div className="admin-product-form-row">

                <div className="admin-product-form-group">

                  <label>
                    Composition
                  </label>

                  <input
                    type="text"
                    name="composition"
                    placeholder="Enter composition"
                    value={formData.composition}
                    onChange={handleInputChange}
                  />

                </div>


                <div className="admin-product-form-group">

                  <label>
                    Dosage Form
                  </label>

                  <input
                    type="text"
                    name="dosageForm"
                    placeholder="e.g. Tablet"
                    value={formData.dosageForm}
                    onChange={handleInputChange}
                  />

                </div>

              </div>


              <div className="admin-product-form-group">

                <label>
                  Packaging
                </label>

                <input
                  type="text"
                  name="packaging"
                  placeholder="e.g. 10 x 10 Tablets"
                  value={formData.packaging}
                  onChange={handleInputChange}
                />

              </div>


              <div className="admin-product-form-group">

  <label>
    Product Image
  </label>

  <input
    type="file"
    accept="image/jpeg,image/png,image/webp"
    onChange={handleImageChange}
  />

  <small>
    JPG, PNG or WebP. Maximum file size: 5 MB.
  </small>

  {imagePreview && (
  <div className="admin-product-image-preview">
    <img
      src={imagePreview}
      alt="Product preview"
    />
  </div>
)}

</div>


              {formError && (

                <div className="admin-product-form-error">
                  {formError}
                </div>

              )}


              <div className="admin-product-modal-actions">

                <button
                  type="button"
                  className="admin-product-cancel"
                  onClick={() => {
                    setShowModal(false);
                    setEditingProduct(null);
                    setFormError("");
                  }}
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className="admin-product-save"
                  disabled={saving}
                >
                  {saving
                    ? "Saving..."
                    : editingProduct
                    ? "Update Product"
                    : "Create Product"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default AdminProducts;