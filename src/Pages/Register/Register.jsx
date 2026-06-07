import './Register.css'
import { Link } from 'react-router-dom'
import googleIcon from '../../assets/google.svg'
import microsoftIcon from '../../assets/microsoft.svg'
import appleIcon from '../../assets/apple.svg'
import phoneIcon from '../../assets/phone.svg'

function Register() {
  return (
    <div className="register-container">
      <h1>Create an account</h1>
      
      <form className="register-form">
        <input 
          type="email" 
          placeholder="Email address" 
          className="email-input"
        />
        
        <button type="submit" className="continue-btn">
          Continue
        </button>
      </form>

      <div className="login-link">
        Already have an account? <Link to="/login">Log in</Link>
      </div>

      <div className="divider">
        <span>OR</span>
      </div>

      <div className="social-buttons">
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

      <div className="footer-links">
        <a href="/terms">Terms of Use</a>
        <span className="separator">|</span>
        <a href="/privacy">Privacy Policy</a>
      </div>
    </div>
  )
}

export default Register