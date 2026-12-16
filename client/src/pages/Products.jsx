import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../services/api";
import "../styles/products.css";

function Products() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getProducts();

setProducts(data.products || []);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);


  // ==========================================
  // GET UNIQUE CATEGORIES
  // ==========================================

  const categories = [
    "All",
    ...new Set(
      products
        .map((product) => product.category)
        .filter(Boolean)
    ),
  ];


  // ==========================================
  // FILTER PRODUCTS
  // ==========================================

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) =>
            product.category === selectedCategory
        );


  return (
    <div className="products-page">

      {/* =====================================
          PRODUCTS HERO
      ====================================== */}

      <section className="products-hero">

        <div className="products-hero-content">

          <span>
            PHARMACEUTICAL PRODUCT PORTFOLIO
          </span>

          <h1>
            Quality Products for
            <br />
            Global Healthcare Markets
          </h1>

          <p>
            Explore our pharmaceutical product portfolio
            and discover products available for international
            sourcing and export requirements.
          </p>

        </div>

      </section>


      {/* =====================================
          PRODUCTS SECTION
      ====================================== */}

      <main className="products-content">

        <div className="products-heading">

          <div>

            <span>
              OUR PRODUCTS
            </span>

            <h2>
              Pharmaceutical Product Portfolio
            </h2>

            <p>
              Browse our available products by category.
            </p>

          </div>

          <div className="product-count">

            <strong>
              {products.length}
            </strong>

            <span>
              Products
            </span>

          </div>

        </div>


        {/* =====================================
            CATEGORY FILTER
        ====================================== */}

        {!loading && !error && products.length > 0 && (

          <div className="category-filter">

            {categories.map((category) => (

              <button
                key={category}
                className={
                  selectedCategory === category
                    ? "category-button active"
                    : "category-button"
                }
                onClick={() =>
                  setSelectedCategory(category)
                }
              >
                {category}
              </button>

            ))}

          </div>

        )}


        {/* =====================================
            LOADING
        ====================================== */}

        {loading && (

          <div className="products-message">
            Loading products...
          </div>

        )}


        {/* =====================================
            ERROR
        ====================================== */}

        {error && (

          <div className="products-error">
            {error}
          </div>

        )}


        {/* =====================================
            NO PRODUCTS
        ====================================== */}

        {!loading &&
          !error &&
          products.length === 0 && (

            <div className="products-empty">

              <h3>
                Products Coming Soon
              </h3>

              <p>
                Our pharmaceutical product portfolio
                is currently being updated.
              </p>

            </div>

        )}


        {/* =====================================
            PRODUCT GRID
        ====================================== */}

        {!loading &&
          !error &&
          filteredProducts.length > 0 && (

            <div className="products-grid">

              {filteredProducts.map((product) => (

                <article
                  className="product-card"
                  key={product._id}
                >

                  {/* Product Image */}

                  <div className="product-image">

                    {product.image ? (

  // <img
  //   src={`http://localhost:5000${product.image}`}
  //   alt={product.name}
  // />
<img
  src={`https://jivanta-lifesciences.onrender.com${product.image}`}
  alt={product.name}
/>
) : (

                      <div className="product-image-placeholder">

                        <span>
                          J
                        </span>

                      </div>

                    )}

                  </div>


                  {/* Product Information */}

                  <div className="product-card-body">

                    <span className="product-category">
                      {product.category}
                    </span>

                    <h3>
                      {product.name}
                    </h3>

                    {product.dosageForm && (

                      <p className="product-dosage">
                        {product.dosageForm}
                      </p>

                    )}

                    <p className="product-description">
                      {product.description}
                    </p>


                    <div className="product-card-footer">

                      <button
                        onClick={() =>
                          navigate(
                            `/products/${product._id}`
                          )
                        }
                      >
                        View Details
                      </button>

                    </div>

                  </div>

                </article>

              ))}

            </div>

        )}


        {/* =====================================
            FILTER EMPTY
        ====================================== */}

        {!loading &&
          !error &&
          products.length > 0 &&
          filteredProducts.length === 0 && (

            <div className="products-empty">

              <h3>
                No Products Found
              </h3>

              <p>
                No products are available in this
                category at the moment.
              </p>

            </div>

        )}

      </main>


      {/* =====================================
          REQUEST QUOTE CTA
      ====================================== */}

      <section className="products-cta">

        <div>

          <span>
            INTERNATIONAL INQUIRIES
          </span>

          <h2>
            Looking for a Specific
            Pharmaceutical Product?
          </h2>

          <p>
            Send us your requirement and our team
            will assist with your enquiry.
          </p>

        </div>

        <button
          onClick={() => navigate("/quote")}
        >
          Request a Quote
        </button>

      </section>

    </div>
  );
}

export default Products;
