
import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion
} from "motion/react";

function App() {
  const [page, setPage] = useState("shop");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");

  const reduceMotion = useReducedMotion();

  const transition = {
    duration: reduceMotion ? 0 : 0.3
  };

  const products = [
    { id: 1, name: "Sneakers", price: 79 },
    { id: 2, name: "Smart Watch", price: 129},
    { id: 3, name: "Headphones", price: 99}
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
    setToast(`${product.name} added to cart!`);

    setTimeout(() => setToast(""), 2000);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="container-fluid p-0">

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg bg-white shadow-sm px-4">
        <div className="container">
          <a className="navbar-brand fw-bold text-primary">
            MotionShop
          </a>

          <div className="ms-auto d-flex gap-2">
            <button
              className="btn btn-outline-primary"
              onClick={() => setPage("shop")}
            >
              Shop
            </button>

            <button
              className="btn btn-outline-primary"
              onClick={() => setPage("about")}
            >
              About
            </button>

            <button
              className="btn btn-primary"
              onClick={() => setCartOpen(true)}
            >
              🛒 Cart ({cart.length})
            </button>
          </div>
        </div>
      </nav>

      {/* Page Transition */}
      <div className="container py-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{
              opacity: 0,
              x: reduceMotion ? 0 : 30
            }}
            animate={{ opacity: 1, x: 0 }}
            exit={{
              opacity: 0,
              x: reduceMotion ? 0 : -30
            }}
            transition={transition}
          >
            {page === "shop" ? (
              <>
                <h1 className="fw-bold text-center">
                  Discover Our Products
                </h1>

                <p className="text-muted text-center mb-5">
                  Find your favorite products.
                </p>

                <div className="row g-4">
                  {products.map((product) => (
                    <div className="col-md-4" key={product.id}>
                      <div className="card product-card h-100 shadow-sm border-0">
                        <div className="product-image text-center">
                          {product.emoji}
                        </div>

                        <div className="card-body text-center">
                          <h5 className="card-title fw-bold">
                            {product.name}
                          </h5>

                          <p className="text-primary fw-bold">
                            ${product.price}
                          </p>

                          <button
                            className="btn btn-primary w-100"
                            onClick={() => addToCart(product)}
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-5">
                <h1>About MotionShop</h1>
                <p className="text-muted">
                  A modern shopping experience with smooth animations.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Added to Cart Animation */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast-message"
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 30
            }}
            animate={{ opacity: 1, y: 0 }}
            exit={{
              opacity: 0,
              y: reduceMotion ? 0 : 20
            }}
            transition={transition}
          >
            <span className="text-success">✓</span> {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              className="cart-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              transition={transition}
            />

            <motion.div
              className="cart-drawer bg-white shadow-lg"
              initial={{
                x: reduceMotion ? 0 : "100%"
              }}
              animate={{ x: 0 }}
              exit={{
                x: reduceMotion ? 0 : "100%"
              }}
              transition={transition}
            >
              <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold">Shopping Cart</h4>

                <button
                  className="btn-close"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close cart"
                />
              </div>

              {cart.length === 0 ? (
                <p className="text-muted">
                  Your cart is empty.
                </p>
              ) : (
                <>
                  {cart.map((item, index) => (
                    <div
                      className="d-flex justify-content-between border-bottom py-3"
                      key={index}
                    >
                      <span>{item.emoji} {item.name}</span>
                      <strong>${item.price}</strong>
                    </div>
                  ))}

                  <h5 className="mt-4">
                    Total: ${total}
                  </h5>

                  <button className="btn btn-primary w-100 mt-3">
                    Checkout
                  </button>
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}

export default App;
