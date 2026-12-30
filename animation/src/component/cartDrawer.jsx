
import { AnimatePresence, motion } from "motion/react";

const products = [
  { id: 1, name: "Wireless Headphones", price: 99 },
  { id: 2, name: "Smart Watch", price: 149 },
  { id: 3, name: "Sneakers", price: 79 },
];

const drawerVariants = {
  hidden: { x: "100%" },
  visible: {
    x: 0,
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  exit: {
    x: "100%",
    transition: { duration: 0.3 },
  },
};

const listVariants = {
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3 },
  },
};

export default function CartDrawer({ isOpen, onClose,onCheckout, }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className="position-fixed top-0 start-0 w-100 h-100 bg-dark"
            style={{ opacity: 0.5, zIndex: 1040 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            className="position-fixed top-0 end-0 h-100 bg-white shadow-lg p-4"
            style={{ width: "380px", maxWidth: "90vw", zIndex: 1050 }}
            variants={drawerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h4 className="mb-0">Shopping Cart</h4>

              <button
                className="btn-close"
                onClick={onClose}
              />
            </div>

            {/* Product list */}
            <motion.div
              variants={listVariants}
              initial="hidden"
              animate="visible"
            >
              {products.map((product) => (
                <motion.div
                  key={product.id}
                  variants={itemVariants}
                  className="card mb-3 border-0 shadow-sm"
                >
                  <div className="card-body d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="mb-1">{product.name}</h6>
                      <small className="text-muted">
                        ${product.price}
                      </small>
                    </div>

                    <button className="btn btn-outline-danger btn-sm">
                      Remove
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <hr />

            <div className="d-flex justify-content-between">
              <h5>Total</h5>
              <h5>$327</h5>
            </div>

            <button className="btn btn-primary w-100 mt-3" onClick={onCheckout}>
              Checkout
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
