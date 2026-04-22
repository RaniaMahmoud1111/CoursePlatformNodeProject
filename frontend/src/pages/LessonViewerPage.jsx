import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { fetchLessonDetails, markLessonCompleted } from "../services/lessonService";
import { createLessonComment, fetchLessonComments } from "../services/commentService";

function LessonViewerPage() {
  const { lessonId } = useParams();
  const { authUser } = useAuth();
  const [lesson, setLesson] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [commentContent, setCommentContent] = useState("");
  const [submittingComment, setSubmittingComment] = useState(false);
  const [markingComplete, setMarkingComplete] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const loadLesson = async () => {
    try {
      const response = await fetchLessonDetails(lessonId);
      setLesson(response.data);
      // Check if lesson is completed (this would need to be implemented in the backend)
      setIsCompleted(false); // For now, assume not completed
    } catch (requestError) {
      setError(requestError?.response?.data?.message || "Failed to load lesson");
    }
  };

  const loadComments = async () => {
    try {
      const response = await fetchLessonComments(lessonId);
      setComments(response.data || []);
    } catch (requestError) {
      // Comments are optional, don't set main error
      console.error("Failed to load comments:", requestError);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError("");
      await Promise.all([loadLesson(), loadComments()]);
      setLoading(false);
    };

    loadData();
  }, [lessonId]);

  const handleCommentSubmit = async (event) => {
    event.preventDefault();
    if (!commentContent.trim() || !authUser) return;

    setSubmittingComment(true);
    try {
      await createLessonComment(lessonId, commentContent.trim());
      setCommentContent("");
      await loadComments(); // Reload comments
    } catch (requestError) {
      setError(requestError?.response?.data?.message || "Failed to add comment");
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleMarkComplete = async () => {
    if (!lesson || !authUser || authUser.role !== "student") return;

    setMarkingComplete(true);
    try {
      await markLessonCompleted(lesson.course, lessonId);
      setIsCompleted(true);
      setError(""); // Clear any previous errors
    } catch (requestError) {
      setError(requestError?.response?.data?.message || "Failed to mark lesson complete");
    } finally {
      setMarkingComplete(false);
    }
  };

  if (loading) {
    return (
      <section>
        <div className="loading">
          <span>Loading lesson...</span>
        </div>
      </section>
    );
  }

  if (error && !lesson) {
    return (
      <section>
        <div className="error-state">
          <h2>Lesson Not Found</h2>
          <p className="error-text">{error}</p>
          <Link to="/courses" className="back-link">← Back to Courses</Link>
        </div>
      </section>
    );
  }

  if (!lesson) {
    return (
      <section>
        <div className="error-state">
          <h2>Lesson Not Found</h2>
          <p>This lesson doesn't exist or has been removed.</p>
          <Link to="/courses" className="back-link">← Back to Courses</Link>
        </div>
      </section>
    );
  }

  return (
    <section>
      <div className="lesson-header">
        <div className="lesson-navigation">
          <Link to={`/courses/${lesson.course}`} className="back-to-course">
            ← Back to Course
          </Link>
        </div>

        <div className="lesson-info">
          <h2>{lesson.title}</h2>
          <div className="lesson-meta">
            <span className="lesson-order">Lesson {lesson.order}</span>
            <span className="lesson-duration">⏱️ {lesson.duration}</span>
            {isCompleted && <span className="completion-badge">✓ Completed</span>}
          </div>
        </div>

        {authUser?.role === "student" && (
          <div className="lesson-actions">
            <button
              type="button"
              onClick={handleMarkComplete}
              disabled={markingComplete || isCompleted}
              className={`complete-button ${isCompleted ? 'completed' : ''}`}
            >
              {markingComplete ? 'Marking...' : isCompleted ? 'Completed' : 'Mark as Complete'}
            </button>
          </div>
        )}
      </div>

      {error && (
        <div className="error-message">
          <p className="error-text">{error}</p>
        </div>
      )}

      <div className="lesson-content">
        <div className="lesson-text">
          {lesson.content.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="comments-section">
        <h3>Discussion ({comments.length})</h3>

        {authUser ? (
          <form className="comment-form" onSubmit={handleCommentSubmit}>
            <div className="comment-input-group">
              <textarea
                value={commentContent}
                onChange={(e) => setCommentContent(e.target.value)}
                placeholder="Share your thoughts about this lesson..."
                rows={3}
                maxLength={1000}
                required
              />
              <div className="comment-actions">
                <span className="character-count">
                  {commentContent.length}/1000
                </span>
                <button
                  type="submit"
                  disabled={submittingComment || !commentContent.trim()}
                  className="comment-submit-button"
                >
                  {submittingComment ? 'Posting...' : 'Post Comment'}
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="login-prompt">
            <p>Please <Link to="/login">log in</Link> to join the discussion.</p>
          </div>
        )}

        <div className="comments-list">
          {comments.length > 0 ? (
            comments.map((comment) => (
              <article className="comment-card" key={comment._id}>
                <div className="comment-header">
                  <div className="comment-author">
                    <span className="author-avatar">
                      {comment.user?.name?.charAt(0)?.toUpperCase() || '?'}
                    </span>
                    <div className="author-info">
                      <span className="author-name">{comment.user?.name || 'Anonymous'}</span>
                      <span className="comment-date">
                        {new Date(comment.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="comment-content">
                  <p>{comment.content}</p>
                </div>
              </article>
            ))
          ) : (
            <div className="no-comments">
              <p>No comments yet. Be the first to share your thoughts!</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default LessonViewerPage;
