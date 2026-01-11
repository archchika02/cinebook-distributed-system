import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../utils/auth';
import SeatGrid from '../components/SeatGrid';
import BookingSummary from '../components/BookingSummary';
import toast from 'react-hot-toast';

const SeatSelection = () => {
  const { showId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [seatStatus, setSeatStatus] = useState({});
  const [loading, setLoading] = useState(true);
  const [confirming, setConfirming] = useState(false);
  const [movie, setMovie] = useState(null);
  const [showtime, setShowtime] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchShowDetails();
    startSeatStatusPolling();
    
    return () => {
      // Clean up seat holds when leaving
      if (selectedSeats.length > 0) {
        releaseSeatHolds();
      }
    };
  }, []);

  const fetchShowDetails = async () => {
    try {
      // Mock data
      const mockMovie = {
        id: 1,
        title: "Interstellar",
        description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        duration: 169,
        rating: "PG-13",
        genre: "Sci-Fi, Adventure",
        language: "English",
        price: 350,
        posterUrl: "https://via.placeholder.com/300x450/0d6efd/FFFFFF?text=Interstellar"
      };
      
      const mockShowtime = {
        id: showId,
        startTime: new Date(Date.now() + 86400000),
        theater: "Screen 1",
        availableSeats: 45
      };
      
      setMovie(mockMovie);
      setShowtime(mockShowtime);
      
      // Simulate initial seat status
      const initialStatus = {};
      const rows = 8;
      const cols = 10;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const seatId = `${String.fromCharCode(65 + row)}${col + 1}`;
          // Randomly mark some seats as booked or on hold
          const rand = Math.random();
          if (rand < 0.3) {
            initialStatus[seatId] = 'booked';
          } else if (rand < 0.4) {
            initialStatus[seatId] = 'hold';
          } else {
            initialStatus[seatId] = 'available';
          }
        }
      }
      setSeatStatus(initialStatus);
      
    } catch (error) {
      toast.error('Failed to load show details');
    } finally {
      setLoading(false);
    }
  };

  const startSeatStatusPolling = () => {
    // Poll seat status every 5 seconds
    const interval = setInterval(async () => {
      try {
        // Simulate seat status updates
        const updatedStatus = { ...seatStatus };
        Object.keys(updatedStatus).forEach(seatId => {
          if (updatedStatus[seatId] === 'hold' && Math.random() < 0.1) {
            updatedStatus[seatId] = 'available'; // Simulate hold expiration
          }
        });
        setSeatStatus(updatedStatus);
      } catch (error) {
        console.error('Error polling seat status:', error);
      }
    }, 5000);
    
    return () => clearInterval(interval);
  };

  const handleSeatSelect = async (seatId) => {
    if (selectedSeats.includes(seatId)) {
      // Deselect seat
      setSelectedSeats(prev => prev.filter(id => id !== seatId));
      // Release hold on backend
      await releaseSeatHold(seatId);
    } else {
      // Select seat
      setSelectedSeats(prev => [...prev, seatId]);
      // Put hold on backend
      await placeSeatHold(seatId);
    }
  };

  const placeSeatHold = async (seatId) => {
    try {
      // Simulate API call to place hold
      toast.success(`Seat ${seatId} held for 2 minutes`);
      setSeatStatus(prev => ({ ...prev, [seatId]: 'hold' }));
    } catch (error) {
      toast.error(`Failed to hold seat ${seatId}`);
    }
  };

  const releaseSeatHold = async (seatId) => {
    try {
      // Simulate API call to release hold
      setSeatStatus(prev => ({ ...prev, [seatId]: 'available' }));
    } catch (error) {
      console.error('Error releasing seat hold:', error);
    }
  };

  const releaseSeatHolds = async () => {
    try {
      // Release all selected seats
      selectedSeats.forEach(seatId => {
        releaseSeatHold(seatId);
      });
    } catch (error) {
      console.error('Error releasing seat holds:', error);
    }
  };

  const handleConfirmBooking = async () => {
    if (selectedSeats.length === 0) {
      toast.error('Please select at least one seat');
      return;
    }

    setConfirming(true);
    try {
      // Simulate API call for booking
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Generate a mock booking ID
      const bookingId = `BK${Date.now()}`;
      
      toast.success('Booking confirmed!');
      navigate(`/booking/${bookingId}/confirm`);
    } catch (error) {
      toast.error('Booking failed. Please try again.');
    } finally {
      setConfirming(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading seat layout...</p>
      </div>
    );
  }

  return (
    <div className="container py-4 fade-in">
      {/* Header */}
      <div className="mb-4">
        <button
          onClick={() => navigate('/shows')}
          className="btn btn-outline-primary mb-3"
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back to Shows
        </button>
        
        <h1 className="fw-bold">
          Select Your Seats for <span className="text-primary">{movie?.title}</span>
        </h1>
        <div className="d-flex flex-wrap gap-3 mt-2">
          <div className="d-flex align-items-center">
            <i className="bi bi-geo-alt text-muted me-2"></i>
            <span className="fw-bold">Theater:</span> {showtime?.theater}
          </div>
          <div className="d-flex align-items-center">
            <i className="bi bi-clock text-muted me-2"></i>
            <span className="fw-bold">Time:</span>{' '}
            {showtime?.startTime?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* Seat Selection Area */}
        <div className="col-lg-8">
          <div className="card">
            <div className="card-header bg-white d-flex justify-content-between align-items-center">
              <h5 className="fw-bold mb-0">
                <i className="bi bi-grid-3x3-gap me-2"></i>
                Select Seats
              </h5>
              <div className="d-flex gap-3">
                <span className="badge bg-primary">
                  <i className="bi bi-server me-1"></i>
                  Server: localhost:3001
                </span>
                <span className="badge bg-warning">
                  <i className="bi bi-lock me-1"></i>
                  Auto-lock: 2 min
                </span>
              </div>
            </div>
            
            <div className="card-body">
              <SeatGrid
                rows={8}
                cols={10}
                selectedSeats={selectedSeats}
                onSeatSelect={handleSeatSelect}
                seatStatus={seatStatus}
              />
              
              {/* Demo Instructions */}
              <div className="card mt-4 bg-light">
                <div className="card-body">
                  <h6 className="fw-bold mb-3">
                    <i className="bi bi-cpu me-2"></i>
                    Distributed System Demo
                  </h6>
                  <ol className="mb-0">
                    <li className="mb-2">Select some seats (they will be locked for 2 minutes)</li>
                    <li className="mb-2">Open another browser and try to select the same seats</li>
                    <li className="mb-2">Kill server on port 3001 during booking process</li>
                    <li>Observe automatic failover to port 3002</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="col-lg-4">
          {movie && showtime && (
            <BookingSummary
              movie={movie}
              showtime={showtime}
              selectedSeats={selectedSeats}
              pricePerSeat={movie.price}
              onConfirm={handleConfirmBooking}
              loading={confirming}
            />
          )}
        </div>
      </div>

      {/* System Architecture Info */}
      <div className="card bg-dark text-white mt-4">
        <div className="card-body">
          <h5 className="card-title fw-bold mb-4">
            <i className="bi bi-diagram-3 me-2"></i>
            Distributed Architecture in Action
          </h5>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-3 bg-dark bg-opacity-50 rounded">
                <h6 className="fw-bold mb-2">Concurrency Control</h6>
                <p className="small text-white-50 mb-0">
                  Distributed locking prevents multiple users from booking the same seat simultaneously
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-3 bg-dark bg-opacity-50 rounded">
                <h6 className="fw-bold mb-2">High Availability</h6>
                <p className="small text-white-50 mb-0">
                  NGINX load balancer distributes requests across multiple backend instances
                </p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-3 bg-dark bg-opacity-50 rounded">
                <h6 className="fw-bold mb-2">Fault Tolerance</h6>
                <p className="small text-white-50 mb-0">
                  Automatic failover to backup server when primary server fails
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live Server Status */}
      <div className="card mt-4">
        <div className="card-body">
          <h5 className="card-title fw-bold mb-3">
            <i className="bi bi-activity me-2"></i>
            Live Server Status
          </h5>
          <div className="row g-3">
            <div className="col-md-6">
              <div className="d-flex align-items-center justify-content-between p-3 bg-success bg-opacity-10 rounded">
                <div>
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  <span className="fw-bold">Primary Server</span>
                </div>
                <div className="text-end">
                  <div className="fw-bold">localhost:3001</div>
                  <small className="text-success">Active</small>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="d-flex align-items-center justify-content-between p-3 bg-success bg-opacity-10 rounded">
                <div>
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  <span className="fw-bold">Backup Server</span>
                </div>
                <div className="text-end">
                  <div className="fw-bold">localhost:3002</div>
                  <small className="text-success">Standby</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeatSelection;