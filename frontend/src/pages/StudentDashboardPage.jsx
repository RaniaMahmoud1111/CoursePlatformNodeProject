import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchMyEnrollments } from "../services/enrollmentService";

function StudentDashboardPage() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadEnrollments = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetchMyEnrollments();
        setEnrollments(response.data || []);
      } catch (requestError) {
        setError(requestError?.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadEnrollments();
  }, []);

  const totalCourses = enrollments.length;
  const completedCourses = enrollments.filter(e => e.progress === 100).length;
  const inProgressCourses = enrollments.filter(e => e.progress > 0 && e.progress < 100).length;
  const notStartedCourses = enrollments.filter(e => e.progress === 0).length;

  if (loading) {
    return (
      <section>
        <div className="loading">
          <span>Loading your dashboard...</span>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="dashboard-header">
        <h2>My Learning Dashboard</h2>
        <p>Track your progress and continue learning</p>
      </div>

      {error && (
        <div className="error-message">
          <p className="error-text">{error}</p>
        </div>
      )}

      {!error && (
        <>
          {/* Stats Overview */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📚</div>
              <div className="stat-content">
                <div className="stat-number">{totalCourses}</div>
                <div className="stat-label">Total Courses</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">✅</div>
              <div className="stat-content">
                <div className="stat-number">{completedCourses}</div>
                <div className="stat-label">Completed</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">📖</div>
              <div className="stat-content">
                <div className="stat-number">{inProgressCourses}</div>
                <div className="stat-label">In Progress</div>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🚀</div>
              <div className="stat-content">
                <div className="stat-number">{notStartedCourses}</div>
                <div className="stat-label">Not Started</div>
              </div>
            </div>
          </div>

          {/* Enrolled Courses */}
          <div className="courses-section">
            <h3>Your Enrolled Courses</h3>
            {enrollments.length > 0 ? (
              <div className="enrollment-grid">
                {enrollments.map((enrollment) => (
                  <article className="enrollment-card" key={enrollment._id}>
                    <div className="enrollment-header">
                      <h4>{enrollment.course?.title}</h4>
                      <span className="course-category">{enrollment.course?.category}</span>
                    </div>

                    <div className="progress-section">
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${enrollment.progress}%` }}
                        ></div>
                      </div>
                      <div className="progress-text">
                        <span className="progress-percentage">{enrollment.progress}%</span>
                        <span className="progress-details">
                          {enrollment.completedLessons?.length || 0} lessons completed
                        </span>
                      </div>
                    </div>

                    <div className="enrollment-meta">
                      <span className="instructor">👨‍🏫 {enrollment.course?.instructor?.name}</span>
                      <span className="duration">⏱️ {enrollment.course?.duration}</span>
                    </div>

                    <div className="enrollment-actions">
                      <Link
                        to={`/courses/${enrollment.course?._id}`}
                        className="continue-button"
                      >
                        {enrollment.progress === 0 ? 'Start Learning' :
                         enrollment.progress === 100 ? 'Review Course' : 'Continue Learning'}
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-dashboard">
                <div className="empty-icon">📚</div>
                <h4>No courses enrolled yet</h4>
                <p>Start your learning journey by exploring and enrolling in courses.</p>
                <Link to="/courses" className="explore-button">
                  Explore Courses
                </Link>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default StudentDashboardPage;
