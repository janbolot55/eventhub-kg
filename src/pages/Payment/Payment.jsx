import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import styles from "./Payment.module.scss";

const Payment = () => {
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [paymentStatus, setPaymentStatus] = useState("idle");
  const [bookingId, setBookingId] = useState("");

  const handlePayment = () => {
    setPaymentStatus("processing");

    setTimeout(() => {
      const isSuccess = Math.random() > 0.3;

      if (isSuccess) {
        setBookingId(`BK-${Date.now()}`);
        setPaymentStatus("success");
      } else {
        setPaymentStatus("failed");
      }
    }, 1500);
  };

  return (
    <section className={styles.paymentPage}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Complete Your Payment</h1>
          <p>Secure your ticket booking</p>
        </div>

        <div className={styles.content}>
          <div className={styles.card}>
            <h2>Order Summary</h2>

            <div className={styles.orderInfo}>
              <p>
                Event: <strong>Mountain Music Festival</strong>
              </p>
              <p>
                Tickets: <strong>2</strong>
              </p>

              <div className={styles.total}>
                <span>Total</span>
                <strong>2,000 com</strong>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <h2>Payment Method</h2>

            <div className={styles.methods}>
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  disabled={
                    paymentStatus === "processing" ||
                    paymentStatus === "success"
                  }
                />
                Bank Card (Visa / Mastercard)
              </label>

              <label>
                <input
                  type="radio"
                  name="payment"
                  value="mbank"
                  checked={paymentMethod === "mbank"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  disabled={
                    paymentStatus === "processing" ||
                    paymentStatus === "success"
                  }
                />
                MBank
              </label>

              <label>
                <input
                  type="radio"
                  name="payment"
                  value="elsom"
                  checked={paymentMethod === "elsom"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  disabled={
                    paymentStatus === "processing" ||
                    paymentStatus === "success"
                  }
                />
                ELSOM
              </label>
            </div>

            {paymentMethod === "card" && (
              <div className={styles.cardDetails}>
                <h2>Card Details</h2>
                <input type="text" placeholder="Cardholder Name" />
                <input type="text" placeholder="Card Number" />
                <input type="text" placeholder="MM/YY" />
                <input type="password" placeholder="CVV" />
              </div>
            )}

            {paymentMethod === "mbank" && (
              <div>
                <h2>MBank Demo Payment</h2>
                <p>Continue with the simulated MBank payment.</p>
              </div>
            )}

            {paymentMethod === "elsom" && (
              <div>
                <h2>ELSOM Demo Payment</h2>
                <p>Continue with the simulated ELSOM payment.</p>
              </div>
            )}

            {paymentStatus !== "success" && (
              <button
                className={styles.payButton}
                onClick={handlePayment}
                disabled={paymentStatus === "processing"}
              >
                {paymentStatus === "processing" ? "Processing..." : "Pay Now"}
              </button>
            )}

            {paymentStatus === "success" && (
              <div className={styles.success}>
                <h2>Booking Confirmed!</h2>
                <p>Your payment was successful.</p>

                <p>Booking ID: {bookingId}</p>
                <p>Event: Mountain Music Festival</p>
                <p>Tickets: 2</p>
                <p>Total Paid: 2,000 KGS</p>
                <p>Status: Confirmed</p>

                <div className={styles.ticket}>
                  <h2>Your E-Ticket</h2>

                  <QRCodeSVG value={bookingId} size={200} level="H" />

                  <p>Ticket ID: {bookingId}</p>
                  <p>Show this QR code at the event entrance.</p>
                </div>
              </div>
            )}

            {paymentStatus === "failed" && (
              <div className={styles.failed}>
                <p>Payment Failed! Please try again.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Payment;
