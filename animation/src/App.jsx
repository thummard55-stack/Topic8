
import { useState, lazy, Suspense } from "react";

import CartDrawer from "./component/cartDrawer";
import DraggableCard from "./component/DraggableCard";

// Lazy load success page
const CheckoutSuccess = lazy(
  () => import("./component/CkeckoutSuccess")
);

function App() {

  const [isOpen, setIsOpen] = useState(false);

  const [checkoutComplete, setCheckoutComplete] =
    useState(false);

  // Checkout handler
  const handleCheckout = () => {
    setIsOpen(false);
    setCheckoutComplete(true);
  };

  // Return to shopping
  const handleBack = () => {
    setCheckoutComplete(false);
  };

  return (
    <>
      {checkoutComplete ? (

        // Success page
        <Suspense
          fallback={
            <div className="text-center p-5">
              Loading checkout...
            </div>
          }
        >
          <CheckoutSuccess onBack={handleBack} />
        </Suspense>

      ) : (

        // Main shopping page
        <>
          <nav className="navbar bg-light px-4">

            <a className="navbar-brand fw-bold" href="#">
              My Store
            </a>

            <button
              className="btn btn-primary"
              onClick={() => setIsOpen(true)}
            >
              Open Cart
            </button>

          </nav>

          <DraggableCard />

          <CartDrawer
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            onCheckout={handleCheckout}
          />

        </>
      )}
    </>
  );
}

export default App;
