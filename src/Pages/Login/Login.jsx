import './Login.css'
import { Link } from 'react-router-dom'
import googleIcon from '../../assets/google.svg'
import microsoftIcon from '../../assets/microsoft.svg'
import appleIcon from '../../assets/apple.svg'
import phoneIcon from '../../assets/phone.svg'

function Login() {
  return (
    <div className="login-container">
      <h1 className="welcome-text">Welcome back</h1>
      
      <form className="login-form">
        <input 
          type="email" 
          placeholder="Email address"
          className="email-input"
          required
        />

        <button type="submit" className="continue-btn">
          Continue
        </button>
      </form>

      <div className="signup-link">
        Don't have an account? <Link to="/register">Sign up</Link>
      </div>

      <div className="divider">
        <span>OR</span>
      </div>

      <div className="social-logins">
        <button className="social-btn google-btn">
          <img src={googleIcon} alt="Google" />
          Continue with Google
        </button>

        <button className="social-btn microsoft-btn">
          <img src={microsoftIcon} alt="Microsoft" />
          Continue with Microsoft Account
        </button>

        <button className="social-btn apple-btn">
          <img src={appleIcon} alt="Apple" />
          Continue with Apple
        </button>

        <button className="social-btn phone-btn">
          <img src={phoneIcon} alt="Phone" />
          Continue with phone
        </button>
      </div>

      <footer className="login-footer">
        <a href="/terms">Terms of Use</a>
        <span className="separator">|</span>
        <a href="/privacy">Privacy Policy</a>
      </footer>
    </div>
  )
}

export default Login