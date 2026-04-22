import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <section className="notfound-page">
      <div className="notfound-card">
        <h2>Page Not Found</h2>
        <p>The page you requested does not exist. Let's get you back on track.</p>
        <Link to="/courses" className="button explore-button">
          Go to Courses
        </Link>
      </div>
    </section>
  );
}

export default NotFoundPage;
