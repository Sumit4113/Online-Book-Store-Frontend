import React, { useEffect, useState } from "react";

import "../adminpanelcss/Payments.css";

import api from "../auth/Api";

export default function Payments() {

  const [payments, setPayments] =
    useState([]);

  // Fetch Payments
  const fetchPayments = async () => {

    try {

      const res = await api.get(
        "/admin/payments"
      );

      setPayments(res.data);

    } catch (error) {

      console.log(error);

    }
  };

  useEffect(() => {

    const fetchPayment = async () => {
      await fetchPayments();
    }

    fetchPayment();

  }, []);

  return (
    <div className="payments-container">

      <h2>Payments</h2>

      <div className="payments-table">

        <table>

          <thead>

            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            {payments.map((payment) => (

              <tr key={payment.id}>

                <td>{payment.id}</td>

                <td>{payment.userName}</td>

                <td>
                  ${payment.amount}
                </td>

                <td>
                  {payment.paymentMethod}
                </td>

                <td>
                  {payment.paymentStatus}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

