import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../utils/auth';
import toast from 'react-hot-toast';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'customer'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      const response = await new Promise(resolve => 
        setTimeout(() => resolve({ 
          data: { 
            token: 'mock-jwt-token-here',
            user: {
              id: 1,
              name: formData.email.split('@')[0],
              email: formData.email,
              role: formData.role
            }
          }
        }), 1000)
      );

      login(response.data.token);
      toast.success('Login successful!');
      
      if (formData.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/shows');
      }
    } catch (error) {
      toast.error('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const demoCredentials = [
    { role: 'customer', email: 'customer@cinebook.com', password: 'password123' },
    { role: 'admin', email: 'admin@cinebook.com', password: 'admin123' }
  ];

  const fillDemoCredentials = (cred) => {
    setFormData({
      email: cred.email,
      password: cred.password,
      role: cred.role
    });
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="text-center mb-5">
            <h1 className="fw-bold text-primary mb-2">
              <i className="bi bi-camera-reels me-2"></i>
              CineBook
            </h1>
            <p className="text-muted">Distributed Movie Booking System</p>
          </div>

          <div className="card shadow-lg">
            <div className="card-body p-5">
              <h3 className="card-title text-center mb-4">
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Sign In
              </h3>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-4">
                  <label className="form-label fw-bold">Login As</label>
                  <div className="btn-group w-100" role="group">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, role: 'customer' })}
                      className={`btn ${formData.role === 'customer' ? 'btn-primary' : 'btn-outline-primary'}`}
                    >
                      <i className="bi bi-person me-2"></i>
                      Customer
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, role: 'admin' })}
                      className={`btn ${formData.role === 'admin' ? 'btn-primary' : 'btn-outline-primary'}`}
                    >
                      <i className="bi bi-shield-check me-2"></i>
                      Administrator
                    </button>
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="email" className="form-label">
                    <i className="bi bi-envelope me-1"></i>
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="form-control form-control-lg"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="password" className="form-label">
                    <i className="bi bi-key me-1"></i>
                    Password
                  </label>
                  <div className="input-group">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      className="form-control form-control-lg"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="btn btn-outline-secondary"
                    >
                      <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                    </button>
                  </div>
                </div>

                {/* Demo Credentials */}
                <div className="alert alert-info mb-4">
                  <h6 className="alert-heading">
                    <i className="bi bi-info-circle me-2"></i>
                    Quick Demo
                  </h6>
                  <div className="small">
                    {demoCredentials.map((cred, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => fillDemoCredentials(cred)}
                        className="btn btn-sm btn-outline-info w-100 text-start mb-1"
                      >
                        <i className="bi bi-person-badge me-2"></i>
                        <strong>{cred.role}:</strong> {cred.email} / {cred.password}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary btn-lg w-100 py-3"
                >
                  {loading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Authenticating...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-box-arrow-in-right me-2"></i>
                      Sign In
                    </>
                  )}
                </button>
              </form>

              <div className="text-center mt-4">
                <p className="text-muted mb-0">
                  Don't have an account?{' '}
                  <Link to="/signup" className="text-primary fw-bold">
                    Sign Up
                  </Link>
                </p>
                <p className="text-muted small mt-2">
                  <i className="bi bi-cpu me-1"></i>
                  Distributed system authentication across multiple instances
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;