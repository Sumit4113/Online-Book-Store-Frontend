import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../style/Payment.css";
import api from "../auth/Api";

export default function Payment() {
console.log("Its checking page all working or not payment");
  const { id } = useParams();
  const navigate = useNavigate();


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

              navigate(`/read-book/${book.id}`);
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

        <div className="paymentHeader">
          <h1>Complete Your Purchase</h1>
          <p>
            Securely purchase this book and start reading instantly.
          </p>
        </div>

        <div className="summaryCard">

          <img
            src={book.bookImage}
            alt={book.title}
          />

          <div className="summaryInfo">

            <span className="bookTag">
              {book.genre}
            </span>

            <h2>{book.title}</h2>

            <p className="author">
              by {book.author}
            </p>

            <div className="priceSection">

              <span className="priceLabel">
                Price
              </span>

              <span className="price">
                ₹{book.price}
              </span>

            </div>

          </div>

        </div>

        <div className="paymentMethods">

          <h3>Payment Information</h3>

          <div className="method">

            <div className="methodIcon">
              💳
            </div>

            <div>

              <h4>Razorpay Secure Checkout</h4>

              <p>
                This project uses Razorpay Test Mode.
                Complete the payment using the Razorpay test flow
                to unlock this book permanently.
              </p>

            </div>

          </div>

        </div>

        <div className="orderSummary">

          <div>
            <span>Book Price</span>
            <span>₹{book.price}</span>
          </div>

          <div>
            <span>Delivery</span>
            <span>Free</span>
          </div>

          <div className="totalRow">
            <span>Total</span>
            <span>₹{book.price}</span>
          </div>

        </div>

        <button
          className="payBtn"
          onClick={handlePayment}
          disabled={loading}
        >

          {loading
            ? "Processing Payment..."
            : `Pay ₹${book.price}`}

        </button>

        <p className="secureNote">
          🔒 Your payment is processed securely by Razorpay.
        </p>

      </div>

    </section>
  );
}