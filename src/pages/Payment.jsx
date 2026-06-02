import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../style/Payment.css";
import api from "../auth/Api";

export default function Payment() {

  const { id } = useParams();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);
  const [book, setBook] = useState(null);
  const [loadingBook, setLoadingBook] = useState(true);

  useEffect(() => {

    api.get(`/books/${id}`)
      .then((response) => {
        setBook(response.data);
        setLoadingBook(false);
      })
      .catch((error) => {
        console.log(error);
        setLoadingBook(false);
      });

  }, [id]);

  if (loadingBook) return <h2>Loading...</h2>;
  if (!book) return <h2>Book not found</h2>;

  const handlePayment = async () => {

    try {

      setLoading(true);

      const userId = localStorage.getItem("userId");

      if (!userId) {
        alert("Please login again");
        return;
      }

      const orderResponse = await api.post(
        "/payment/create-order",
        {
          userId,
          bookId: book.id,
          amount: Number(book.price)
        }
      );

      const order = orderResponse.data;

      const options = {
        key: "rzp_test_Sq5WKpvdz2m2uL",
        amount: order.amount,
        currency: order.currency,
        name: "Online Book Store",
        description: "Book Purchase",
        order_id: order.id,

        handler: async function (response) {

          try {

            const verifyResponse = await api.post(
              "/payment/verify",
              {
                razorpayOrderId:
                  response.razorpay_order_id,

                razorpayPaymentId:
                  response.razorpay_payment_id,

                razorpaySignature:
                  response.razorpay_signature
              }
            );

            if (verifyResponse.status === 200) {

              alert("✅ Payment Successful");

              navigate(`/bookreader/${book.id}`);
            }

          } catch (error) {

            console.log(error);

            alert("Payment Verification Failed");
          }
        },

        prefill: {
          name: "Customer"
        },

        theme: {
          color: "#4f46e5"
        }
      };

      const razorpay =
        new window.Razorpay(options);

      razorpay.open();

    } catch (error) {

      console.log(error);

      alert("Payment Failed");

    } finally {

      setLoading(false);
    }
  };

  return (
    <section className="paymentPage">

      <div className="paymentCard">

        <h1>Checkout</h1>

        <div className="summaryCard">

          <img
            src={book.bookImage}
            alt={book.title}
          />

          <div>
            <h2>{book.title}</h2>
            <p>{book.author}</p>

            <span className="price">
              ₹{book.price}
            </span>
          </div>

        </div>

        <div className="paymentMethods">

          <h3>Payment Method</h3>

          <label className="method">
            <input
              type="radio"
              checked={paymentMethod === "CARD"}
              onChange={() =>
                setPaymentMethod("CARD")
              }
            />
            Credit / Debit Card
          </label>

          <label className="method">
            <input
              type="radio"
              checked={paymentMethod === "UPI"}
              onChange={() =>
                setPaymentMethod("UPI")
              }
            />
            UPI
          </label>

          <label className="method">
            <input
              type="radio"
              checked={paymentMethod === "NETBANKING"}
              onChange={() =>
                setPaymentMethod("NETBANKING")
              }
            />
            Net Banking
          </label>

        </div>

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
          🔒 Secure Payment via Razorpay
        </p>

      </div>

    </section>
  );
}