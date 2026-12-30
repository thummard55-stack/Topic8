
import { useEffect, useState } from "react";
import {Lottie} from "lottie-react";

function CheckoutSuccess({ onBack }) {

  const [animationData, setAnimationData] = useState(null);

  // Load animation only when this component mounts
  useEffect(() => {

    let active = true;

    import("../assets/success.json")
      .then((module) => {
        if (active) {
          setAnimationData(module.default ?? module);
        }
      })
      .catch((error) => {
        console.error("Animation loading failed:", error);
      });

    return () => {
      active = false;
    };

  }, []);

  return (
    <div className="container py-5">

      <div className="row justify-content-center">

        <div className="col-md-6 text-center">

          {/* Lottie animation */}
          <div
            className="mx-auto"
            style={{ maxWidth: "250px" }}
          >

            {animationData ? (
              <Lottie
                src={animationData}
                autoplay={true}
                loop={false}
                segment={[0, 50]}
                className="mx-auto"
                style={{ width: "200px", height: "200px" }}
              />
            ) : (
              <div
                className="d-flex align-items-center justify-content-center"
                style={{ height: "200px" }}
              >
                <div className="spinner-border text-success">
                  <span className="visually-hidden">
                    Loading...
                  </span>
                </div>
              </div>
            )}

          </div>

          {/* Success message */}
          <h2 className="text-success fw-bold">
            Payment Successful!
          </h2>

          <p className="text-muted mt-3">
            Thank you for your purchase.
            Your order has been placed successfully.
          </p>

          <button
            className="btn btn-success mt-3 px-4"
            onClick={onBack}
          >
            Continue Shopping
          </button>

        </div>

      </div>

    </div>
  );
}

export default CheckoutSuccess;
