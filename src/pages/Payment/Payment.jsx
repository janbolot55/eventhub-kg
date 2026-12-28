import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { useMain } from "../../app/provider/MainProvider";

import styles from "./Payment.module.scss";

const Payment = () => {
  const { id } = useParams();
  const { events, eventsLoading, eventsError, fetchEvents } = useMain();

  const [paymentMethod, setPaymentMethod] = useState("card");
  const [paymentStatus, setPaymentStatus] = useState("idle");
  const [bookingId, setBookingId] = useState("");
  const [quantity, setQuantity] = useState(1);

  const event = events.find((item) => String(item.id) === String(id));

  if (eventsLoading) {
    return <p>Loading event...</p>;
  }

  if (eventsError) {
    return (
      <div>
        <p>Failed to load event.</p>
        <button type="button" onClick={fetchEvents}>
          Try again
        </button>
      </div>
    );
  }

  if (!event) {
    return (
      <div>
        <h2>Event not found</h2>
        <Link to="/events">Back to events</Link>
      </div>
    );
  }

  const price = Number(event.price ?? 0);
  const availableTickets = Number(event.tickets ?? 0);
  const total = price * quantity;

  const isLocked =
    paymentStatus === "processing" || paymentStatus === "success";

  const handlePayment = () => {
    if (isLocked || quantity > availableTickets || quantity < 1) return;

    setPaymentStatus("processing");

    setTimeout(() => {
      setBookingId(`DEMO-${Date.now()}`);
      setPaymentStatus("success");
    }, 1500);
  };

  return (
    <section className={styles.paymentPage}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1>Complete Your Payment</h1>
          <p>Demo payment — no real charge</p>
        </div>

        <div className={styles.content}>
          <div className={styles.card}>
            <h2>Order Summary</h2>

            <div className={styles.orderInfo}>
              <p>
                Event: <strong>{event.title}</strong>
              </p>

              <p>
                Price per ticket:{" "}
                <strong>{price.toLocaleString("en-US")} сом</strong>
              </p>

              <p>Available tickets: {availableTickets}</p>

              <label>
                Tickets:{" "}
                <input
                  type="number"
                  min="1"
                  max={Math.max(1, availableTickets)}
                  value={quantity}
                  disabled={isLocked || availableTickets < 1}
                  onChange={(e) => {
                    const value = Number(e.target.value);

                    setQuantity(
                      Math.max(
                        1,
                        Math.min(Math.floor(value) || 1, availableTickets),
                      ),
                    );
                  }}
                />
              </label>

              <div className={styles.total}>
                <span>Total</span>
                <strong>{total.toLocaleString("en-US")} сом</strong>
              </div>
            </div>
          </div>

          <div className={styles.card}>
            <h2>Payment Method</h2>

            <div className={styles.methods}>
              {[
                { value: "card", label: "Bank Card (Visa / Mastercard)" },
                { value: "mbank", label: "MBank" },
                { value: "elsom", label: "ELSOM" },
              ].map((method) => (
                <label key={method.value}>
                  <input
                    type="radio"
                    name="payment"
                    value={method.value}
                    checked={paymentMethod === method.value}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    disabled={isLocked}
                  />
                  {method.label}
                </label>
              ))}
            </div>

            <p>Demo mode. Do not enter real payment details.</p>

            {paymentStatus !== "success" && (
              <button
                type="button"
                className={styles.payButton}
                onClick={handlePayment}
                disabled={isLocked || availableTickets < 1}
              >
                {availableTickets < 1
                  ? "Sold out"
                  : paymentStatus === "processing"
                    ? "Processing..."
                    : "Confirm Demo Payment"}
              </button>
            )}

            {paymentStatus === "success" && (
              <div className={styles.success}>
                <h2>Demo Payment Successful!</h2>

                <p>Booking ID: {bookingId}</p>
                <p>Event: {event.title}</p>
                <p>Tickets: {quantity}</p>
                <p>Total: {total.toLocaleString("en-US")} сом</p>

                <div className={styles.ticket}>
                  <h2>Demo E-Ticket</h2>

                  <QRCodeSVG value={bookingId} size={200} level="H" />

                  <p>Ticket ID: {bookingId}</p>
                  <p>This demo QR code is not valid for entry.</p>
                </div>

                <Link to="/events">Back to events</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Payment;
