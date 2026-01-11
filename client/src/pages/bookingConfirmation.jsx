import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const BookingConfirmation = () => {
  const { bookingId } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setBooking({
        id: bookingId,
        movieTitle: "Interstellar",
        theater: "PVR Cinemas - Forum Mall",
        screen: "Screen 1",
        date: new Date(Date.now() + 86400000),
        time: "18:30",
        seats: ["A5", "A6", "A7"],
        totalAmount: 1070,
        bookingTime: new Date(),
        qrCode: `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${bookingId}`,
        user: {
          name: "John Doe",
          email: "john@example.com"
        }
      });
      setLoading(false);
    }, 1000);
  }, [bookingId]);

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading booking details...</p>
      </div>
    );
  }

  return (
    <div className="container py-5">
      {/* Success Message */}
      <div className="text-center mb-5">
        <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-10 rounded-circle mb-4" style={{ width: '100px', height: '100px' }}>
          <i className="bi bi-check-circle-fill text-success fs-1"></i>
        </div>
        <h1 className="fw-bold mb-2">Booking Confirmed!</h1>
        <p className="text-muted lead">
          Your tickets have been booked successfully on our distributed system
        </p>
        <div className="badge bg-primary bg-opacity-10 text-primary fs-6 px-3 py-2">
          <i className="bi bi-receipt me-2"></i>
          Booking ID: {booking.id}
        </div>
      </div>

      <div className="row g-4">
        {/* Left Column - Ticket Details */}
        <div className="col-lg-8">
          {/* Ticket Card */}
          <div className="card border-primary border-2 shadow-lg">
            <div className="row g-0">
              {/* Movie Poster */}
              <div className="col-md-4 bg-primary bg-opacity-10 d-flex align-items-center justify-content-center p-4">
                <i className="bi bi-qr-code-scan text-primary" style={{ fontSize: '8rem' }}></i>
              </div>
              
              {/* Booking Details */}
              <div className="col-md-8">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start mb-4">
                    <div>
                      <h2 className="card-title fw-bold">{booking.movieTitle}</h2>
                      <div className="d-flex align-items-center mt-2">
                        <span className="badge bg-info me-2">PG-13</span>
                        <span className="text-muted">Sci-Fi • 2h 49m</span>
                      </div>
                    </div>
                    <div className="text-end">
                      <h3 className="text-primary fw-bold">₹{booking.totalAmount}</h3>
                      <small className="text-muted">Total Paid</small>
                    </div>
                  </div>
                  
                  <div className="row g-3 mb-4">
                    <div className="col-md-6">
                      <div className="d-flex align-items-center">
                        <i className="bi bi-calendar3 text-primary fs-4 me-3"></i>
                        <div>
                          <div className="text-muted small">Date</div>
                          <div className="fw-bold">{formatDate(booking.date)}</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="d-flex align-items-center">
                        <i className="bi bi-clock text-primary fs-4 me-3"></i>
                        <div>
                          <div className="text-muted small">Time</div>
                          <div className="fw-bold">{booking.time}</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="d-flex align-items-center">
                        <i className="bi bi-geo-alt text-primary fs-4 me-3"></i>
                        <div>
                          <div className="text-muted small">Theater & Screen</div>
                          <div className="fw-bold">{booking.theater} - {booking.screen}</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="d-flex align-items-center">
                        <i className="bi bi-person-circle text-primary fs-4 me-3"></i>
                        <div>
                          <div className="text-muted small">Seats</div>
                          <div className="fw-bold">{booking.seats.join(', ')}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="alert alert-success">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-check-circle-fill text-success fs-4 me-3"></i>
                      <div>
                        <h6 className="fw-bold mb-1">Distributed Transaction Successful</h6>
                        <p className="mb-0 small">Booking confirmed across all server instances with consistency guarantee</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* System Architecture Success */}
          <div className="card mt-4">
            <div className="card-body">
              <h4 className="card-title fw-bold mb-4">
                <i className="bi bi-diagram-3 me-2"></i>
                Behind the Scenes
              </h4>
              <div className="row g-4">
                <div className="col-md-6">
                  <div className="card bg-light">
                    <div className="card-body">
                      <h6 className="fw-bold mb-3">Transaction Flow</h6>
                      <ul className="list-unstyled mb-0">
                        <li className="mb-2">
                          <i className="bi bi-check-circle-fill text-success me-2"></i>
                          Seat lock acquired (2 minutes)
                        </li>
                        <li className="mb-2">
                          <i className="bi bi-check-circle-fill text-success me-2"></i>
                          Payment processed
                        </li>
                        <li className="mb-2">
                          <i className="bi bi-check-circle-fill text-success me-2"></i>
                          Database commit across instances
                        </li>
                        <li>
                          <i className="bi bi-check-circle-fill text-success me-2"></i>
                          Lock released
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="card bg-light">
                    <div className="card-body">
                      <h6 className="fw-bold mb-3">System Health</h6>
                      <ul className="list-unstyled mb-0">
                        <li className="mb-2">
                          <i className="bi bi-check-circle-fill text-success me-2"></i>
                          Primary server: localhost:3001
                        </li>
                        <li className="mb-2">
                          <i className="bi bi-check-circle-fill text-success me-2"></i>
                          Backup server: localhost:3002
                        </li>
                        <li className="mb-2">
                          <i className="bi bi-check-circle-fill text-success me-2"></i>
                          Load balancer: Active
                        </li>
                        <li>
                          <i className="bi bi-check-circle-fill text-success me-2"></i>
                          Database: Synchronized
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Actions */}
        <div className="col-lg-4">
          {/* QR Code */}
          <div className="card text-center shadow">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-3">
                <i className="bi bi-qr-code me-2"></i>
                Digital Ticket
              </h5>
              <div className="bg-light rounded p-3 mb-3">
                <img
                  src={booking.qrCode}
                  alt="QR Code"
                  className="img-fluid"
                />
              </div>
              <p className="text-muted small">
                <i className="bi bi-info-circle me-1"></i>
                Show this QR code at the theater entrance
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="card mt-4">
            <div className="card-body">
              <button className="btn btn-primary w-100 mb-3">
                <i className="bi bi-download me-2"></i>
                Download Tickets
              </button>
              <button className="btn btn-outline-primary w-100 mb-3">
                <i className="bi bi-share me-2"></i>
                Share Booking
              </button>
              <Link
                to="/shows"
                className="btn btn-outline-secondary w-100"
              >
                <i className="bi bi-ticket-perforated me-2"></i>
                Book More Tickets
              </Link>
            </div>
          </div>

          {/* User Info */}
          <div className="card mt-4">
            <div className="card-body">
              <h5 className="card-title fw-bold mb-3">
                <i className="bi bi-person-badge me-2"></i>
                Booking Information
              </h5>
              <div className="mb-3">
                <div className="text-muted small">Name</div>
                <div className="fw-bold">{booking.user.name}</div>
              </div>
              <div className="mb-3">
                <div className="text-muted small">Email</div>
                <div className="fw-bold">{booking.user.email}</div>
              </div>
              <div>
                <div className="text-muted small">Booking Time</div>
                <div className="fw-bold">{booking.bookingTime.toLocaleString()}</div>
              </div>
            </div>
          </div>

          {/* Support */}
          <div className="alert alert-primary mt-4">
            <h6 className="alert-heading">
              <i className="bi bi-question-circle me-2"></i>
              Need Help?
            </h6>
            <p className="mb-0 small">
              Our distributed support system ensures quick response times.
              Contact support if you face any issues.
            </p>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="text-center mt-5 pt-4 border-top">
        <p className="text-muted">
          <i className="bi bi-cpu me-1"></i>
          This booking was processed through our distributed system with automatic failover capability.
          Your transaction is secured across multiple server instances.
        </p>
      </div>
    </div>
  );
};

export default BookingConfirmation;