import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchMyEnrollments } from "../services/enrollmentService";
import { fetchInstructorCourses } from "../services/courseService";

function ProfilePage() {
  const { authUser } = useAuth();
  const [enrollments, setEnrollments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfileData = async () => {
      setLoading(true);
      setError("");
      try {
        if (authUser?.role === "student") {
          const response = await fetchMyEnrollments();
          setEnrollments(response.data || []);
        } else if (authUser?.role === "instructor") {
          const response = await fetchInstructorCourses(authUser._id);
          setCourses(response.data || []);
        }
      } catch (requestError) {
        setError(requestError?.response?.data?.message || "Unable to load profile details.");
      } finally {
        setLoading(false);
      }
    };

    loadProfileData();
  }, [authUser]);

  if (loading) {
    return (
      <section>
        <div className="loading">
          <span>Loading profile...</span>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="page-header">
        <h2>My Profile</h2>
        <p>Review your account details and your learning activity.</p>
      </div>

      <div className="profile-card">
        <div className="profile-info">
          <h3>{authUser?.name}</h3>
          <p className="muted-text">{authUser?.email}</p>
          <p className="profile-role">Role: {authUser?.role}</p>
        </div>
      </div>

      {error && (
        <div className="error-message">
          <p className="error-text">{error}</p>
        </div>
      )}

      {authUser?.role === "student" && (
        <div className="profile-section">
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
                  <div className="enrollment-actions">
                    <Link to={`/courses/${enrollment.course?._id}`} className="continue-button">
                      Continue Course
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h4>No enrolled courses yet</h4>
              <p>Enroll in a course to begin your learning journey.</p>
              <Link to="/courses" className="explore-button">
                Explore Courses
              </Link>
            </div>
          )}
        </div>
      )}

      {authUser?.role === "instructor" && (
        <div className="profile-section">
          <h3>Courses You Teach</h3>
          {courses.length > 0 ? (
            <div className="card-grid">
              {courses.map((course) => (
                <article className="course-card" key={course._id}>
                  <div className="course-header">
                    <h3>{course.title}</h3>
                    <span className="course-category">{course.category}</span>
                  </div>
                  <p className="course-description">{course.description}</p>
                  <div className="course-meta">
                    <span className="course-duration">{course.duration || "—"}</span>
                    <span className="course-level">{course.level || "—"}</span>
                  </div>
                  <Link to={`/courses/${course._id}`} className="course-link">
                    View Course
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h4>No courses published yet</h4>
              <p>Create a course to begin sharing your expertise.</p>
              <Link to="/courses" className="explore-button">
                Browse Platform
              </Link>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default ProfilePage;
