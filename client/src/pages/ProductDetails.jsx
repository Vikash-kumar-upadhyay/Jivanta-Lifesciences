import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import "../styles/product-details.css";

const SERVER_URL = "http://localhost:5000";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProductById(id);

        setProduct(data.product);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="product-details-message">
        Loading product...
      </div>
    );
  }

  if (error) {
    return (
      <div className="product-details-message">
        <h2>Product Not Found</h2>
        <p>{error}</p>

        <button onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="product-details-page">

      <section className="product-details">

        {/* Product Image */}

        <div className="product-details-image">

          {product.image ? (
            <img
              src={`${SERVER_URL}${product.image}`}
              alt={product.name}
            />
          ) : (
            <div className="product-details-placeholder">
              <span>J</span>
            </div>
          )}

        </div>


        {/* Product Information */}

        <div className="product-details-content">

          <span className="product-category">
            {product.category}
          </span>

          <h1>
            {product.name}
          </h1>

          {product.dosageForm && (
            <p className="product-details-dosage">
              {product.dosageForm}
            </p>
          )}

          <div className="product-details-description">

            <h3>
              Product Description
            </h3>

            <p>
              {product.description}
            </p>

          </div>


          {/* Product Specifications */}

          <div className="product-specifications">

            {product.composition && (
              <div>
                <span>Composition</span>
                <strong>{product.composition}</strong>
              </div>
            )}

            {product.dosageForm && (
              <div>
                <span>Dosage Form</span>
                <strong>{product.dosageForm}</strong>
              </div>
            )}

            {product.packaging && (
              <div>
                <span>Packaging</span>
                <strong>{product.packaging}</strong>
              </div>
            )}

          </div>


          {/* Actions */}

          <div className="product-details-actions">

            <button
              onClick={() => navigate("/quote")}
            >
              Request a Quote
            </button>

            <button
              onClick={() => navigate("/products")}
            >
              Back to Products
            </button>

          </div>

        </div>

      </section>

    </div>
  );
}

export default ProductDetails;