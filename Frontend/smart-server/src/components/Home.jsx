import { Link } from "react-router-dom";
import "./Home.css"; // optional for styling

export default function Home() {
  return (
    <div className="home">
      <img src="/logo.jpg" alt="Smart Server Logo" className="home-logo" />
      <h1>Welcome to A.I Study Buddy</h1>
      <p>Your personalized AI-powered learning assistant.</p>
      <Link to="/auth">
        <button className="get-started-btn">Get Started</button>
      </Link>
    </div>
  );
}