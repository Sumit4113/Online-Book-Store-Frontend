import React, { useState } from "react";
import { useParams } from "react-router-dom";
import "../style/Payment.css";

export default function Payment() {

  const { id } = useParams();

  // Selected payment method
  const [paymentMethod, setPaymentMethod] = useState("UPI");

  // Loading state
  const [loading, setLoading] = useState(false);

  // Dummy Book Data
  const book = {
    title: `Book Title #${id}`,
    author: "Author Name",
    price: 399,
    image: "https://picsum.photos/200"
  };

  // Payment Handler
  const handlePayment = async () => {

    try {

      setLoading(true);

      // STEP 1 → Create Order from Backend
      const response = await fetch(
        "http://localhost:8080/payment/create-order",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            amount: book.price
          })
        }
      );

      const order = await response.json();

      console.log("ORDER RESPONSE:", order);

      // STEP 2 → Razorpay Config
      const options = {

        key: "rzp_test_xxxxxxxxx",

        amount: order.amount,

        currency: order.currency,

        name: "Online Book Store",

        description: "Book Purchase",

        image: "https://cdn-icons-png.flaticon.com/512/10433/10433049.png",

        order_id: order.id,

        handler: async function (response) {

          console.log("PAYMENT SUCCESS:", response);

          // STEP 3 → Verify Payment
          const verifyResponse = await fetch(
            "http://localhost:8080/payment/verify",
            {
              method: "POST",

              headers: {
                "Content-Type": "application/json"
              },

              body: JSON.stringify(response)
            }
          );

          const verifyData = await verifyResponse.text();

          alert("✅ Payment Successful");

          console.log(verifyData);
        },

        prefill: {
          name: "Sumit",
          email: "sumit@example.com",
          contact: "9999999999"
        },

        theme: {
          color: "#121212"
        }
      };

      // STEP 4 → Open Razorpay
      const razorpay = new window.Razorpay(options);

      razorpay.open();

    } catch (error) {

      console.error(error);

      alert("❌ Payment Failed");

    } finally {

      setLoading(false);

    }
  };

  return (

    <section className="paymentPage">

      <h1 className="pageTitle">Checkout</h1>

      {/* Book Summary */}
      <div className="summaryCard">

        <img src={book.image} alt="book" />

        <div>

          <h2>{book.title}</h2>

          <p>{book.author}</p>

          <span className="price">
            ₹{book.price}
          </span>

        </div>

      </div>

      {/* Payment Methods */}
      <div className="paymentMethods">

        <h3>Select Payment Method</h3>

        <label className="method">

          <input
            type="radio"
            name="pay"
            checked={paymentMethod === "CARD"}
            onChange={() => setPaymentMethod("CARD")}
          />

          💳 Credit / Debit Card

        </label>

        <label className="method">

          <input
            type="radio"
            name="pay"
            checked={paymentMethod === "UPI"}
            onChange={() => setPaymentMethod("UPI")}
          />

          📱 UPI (GPay / PhonePe)

        </label>

        <label className="method">

          <input
            type="radio"
            name="pay"
            checked={paymentMethod === "NETBANKING"}
            onChange={() => setPaymentMethod("NETBANKING")}
          />

          🏦 Net Banking

        </label>

      </div>

      {/* Pay Button */}
      <button
        className="payBtn"
        onClick={handlePayment}
        disabled={loading}
      >

        {
          loading
            ? "Processing..."
            : `Pay ₹${book.price}`
        }

      </button>

      <p className="secureNote">
        🔒 100% Secure Payment
      </p>

    </section>
  );
}