import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import CourseChatbot from "../components/chat/CourseChatbot.jsx";
import { enrollInCourse, fetchCourseDetails } from "../services/courseService";
import { fetchMyEnrollments } from "../services/enrollmentService";

function CourseDetailsPage() {
  const { courseId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { authUser } = useAuth();
  const [courseData, setCourseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrolling, setEnrolling] = useState(false);

  useEffect(() => {
    if (!authUser || authUser.role !== "student") {
      setIsEnrolled(false);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const res = await fetchMyEnrollments();
        const list = res.data || [];
        const enrolled = list.some((item) => {
          const cid = item.course?._id ?? item.course;
          return String(cid) === String(courseId);
        });
        if (!cancelled) setIsEnrolled(enrolled);
      } catch {
        if (!cancelled) setIsEnrolled(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [authUser, courseId]);

  useEffect(() => {
    const loadCourse = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetchCourseDetails(courseId);
        setCourseData(response.data);
      } catch (requestError) {
        setError(requestError?.response?.data?.message || "Failed to load course");
      } finally {
        setLoading(false);
      }
    };
    loadCourse();
  }, [courseId]);

  const handleEnroll = async () => {
    if (!authUser) {
      navigate("/login", { state: { from: location.pathname } });
      return;
    }

    if (authUser.role !== "student") {
      setActionMessage("Only students can enroll in courses.");
      return;
    }

    setEnrolling(true);
    try {
      await enrollInCourse(courseId);
      setIsEnrolled(true);
      setActionMessage("Successfully enrolled in this course!");
    } catch (requestError) {
      setActionMessage(requestError?.response?.data?.message || "Enrollment failed.");
    } finally {
      setEnrolling(false);
    }
  };

  const canUseChat =
    Boolean(authUser) &&
    (authUser.role === "instructor" || (authUser.role === "student" && isEnrolled));

  const chatDisabledHint = !authUser
    ? "Log in and enroll in this course to use the assistant."
    : authUser.role === "student" && !isEnrolled
      ? "Enroll in this course to ask the assistant about lessons and content."
      : "";

  if (loading) {
    return (
      <section>
        <div className="loading">
          <span>Loading course details...</span>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <div className="error-state">
          <h2>Course Not Found</h2>
          <p className="error-text">{error}</p>
          <Link to="/courses" className="back-link">← Back to Courses</Link>
        </div>
      </section>
    );
  }

  if (!courseData) {
    return (
      <section>
        <div className="error-state">
          <h2>Course Not Found</h2>
          <p>This course doesn't exist or has been removed.</p>
          <Link to="/courses" className="back-link">← Back to Courses</Link>
        </div>
      </section>
    );
  }

  const { course, lessons } = courseData;

  return (
    <section>
      <div className="course-hero">
        <div className="course-header">
          <div className="course-title-section">
            <h2>{course.title}</h2>
            <div className="course-meta-badges">
              <span className="badge badge-level">{course.level}</span>
              <span className="badge badge-category">{course.category}</span>
              <span className="badge badge-duration">⏱️ {course.duration}</span>
            </div>
          </div>
          <div className="course-price-section">
            <div className="price-display">
              <span className="price">${course.price}</span>
            </div>
            {authUser?.role === "student" && (
              <div className="enrollment-section">
                {isEnrolled ? (
                  <div className="enrolled-status">
                    <span className="enrolled-badge">✓ Enrolled</span>
                    <Link to="/dashboard" className="dashboard-link">
                      View in Dashboard
                    </Link>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleEnroll}
                    disabled={enrolling}
                    className="enroll-button"
                  >
                    {enrolling ? "Enrolling..." : "Enroll Now"}
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="course-description">
          <p>{course.description}</p>
        </div>

        <div className="course-instructor">
          <div className="instructor-info">
            <span className="instructor-avatar">👨‍🏫</span>
            <div>
              <span className="instructor-label">Instructor</span>
              <span className="instructor-name">{course.instructor?.name || 'Unknown Instructor'}</span>
            </div>
          </div>
        </div>

        {actionMessage && (
          <div className={`message ${actionMessage.includes('Successfully') ? 'success-message' : 'error-message'}`}>
            {actionMessage}
          </div>
        )}
      </div>

      <div className="course-content">
        <div className="lessons-section">
          <h3>Course Lessons ({lessons.length})</h3>
          {lessons.length > 0 ? (
            <div className="lessons-grid">
              {lessons.map((lesson) => (
                <article className="lesson-card" key={lesson._id}>
                  <div className="lesson-header">
                    <span className="lesson-number">{lesson.order}</span>
                    <h4 className="lesson-title">{lesson.title}</h4>
                    <span className="lesson-duration">{lesson.duration}</span>
                  </div>
                  <p className="lesson-preview">
                    {lesson.content.length > 150
                      ? `${lesson.content.slice(0, 150)}...`
                      : lesson.content
                    }
                  </p>
                  <Link
                    to={`/lessons/${lesson._id}`}
                    className="lesson-link"
                  >
                    {isEnrolled ? 'Start Lesson' : 'Preview Lesson'}
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h4>No lessons available</h4>
              <p>This course doesn't have any lessons yet.</p>
            </div>
          )}
        </div>

        <div className="chat-section">
          <h3>Course Assistant</h3>
          <CourseChatbot
            courseId={courseId}
            disabled={!canUseChat}
            disabledHint={chatDisabledHint}
          />
        </div>
      </div>
    </section>
  );
}

export default CourseDetailsPage;
