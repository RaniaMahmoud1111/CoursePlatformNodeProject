import { useEffect, useState, useMemo, useCallback } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { fetchCourses } from "../services/courseService";

function CoursesListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [meta, setMeta] = useState({ page: 1, totalPages: 1 });
  const [searchInput, setSearchInput] = useState("");
  const [categoryInput, setCategoryInput] = useState("");

  const page = Number(searchParams.get("page") || "1");
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";

  useEffect(() => {
    setSearchInput(search);
    setCategoryInput(category);
  }, [search, category]);

  const loadCourses = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetchCourses({ page, limit: 6, search, category });
      setCourses(response.data || []);
      setMeta({
        page: response.page || 1,
        totalPages: response.totalPages || 1,
      });
    } catch (requestError) {
      setError(requestError?.response?.data?.message || "Failed to load courses");
    } finally {
      setLoading(false);
    }
  }, [page, search, category]);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const updateParams = useCallback((updates) => {
    const merged = {
      page: String(updates.page ?? page),
      search: updates.search ?? search,
      category: updates.category ?? category,
    };
    if (!merged.search) delete merged.search;
    if (!merged.category) delete merged.category;
    setSearchParams(merged);
  }, [page, search, category, setSearchParams]);

  const handleSearch = useCallback(() => {
    updateParams({ page: 1, search: searchInput, category: categoryInput });
  }, [updateParams, searchInput, categoryInput]);

  const handleKeyPress = useCallback((event) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  }, [handleSearch]);

  const coursesCount = useMemo(() => courses.length, [courses.length]);

  return (
    <section>
      <div className="page-header">
        <h2>Explore Courses</h2>
        <p>Discover and enroll in courses to advance your skills</p>
      </div>

      <div className="filters-section">
        <div className="search-filters">
          <div className="search-input-group">
            <input
              type="text"
              placeholder="Search courses..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="search-input"
            />
            <input
              type="text"
              placeholder="Filter by category..."
              value={categoryInput}
              onChange={(e) => setCategoryInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="search-input"
            />
            <button onClick={handleSearch} className="search-button">
              Search
            </button>
          </div>
        </div>
      </div>

      {loading && (
        <div className="loading">
          <span>Loading courses...</span>
        </div>
      )}

      {error && <p className="error-text">{error}</p>}

      {!loading && !error && (
        <>
          {courses.length > 0 ? (
            <>
              <div className="courses-count">
                <p>Found {coursesCount} course{coursesCount !== 1 ? 's' : ''}</p>
              </div>
              <div className="card-grid">
                {courses.map((course) => (
                  <article className="course-card" key={course._id}>
                    <div className="course-header">
                      <h3>{course.title}</h3>
                      <span className="course-category">{course.category}</span>
                    </div>
                    <p className="course-description">{course.description}</p>
                    <div className="course-meta">
                      <span className="course-instructor">
                        By {course.instructor?.name || 'Instructor'}
                      </span>
                      <span className="course-duration">{course.duration}</span>
                      <span className="course-level">{course.level}</span>
                    </div>
                    <div className="course-price">
                      <span className="price">${course.price}</span>
                    </div>
                    <Link to={`/courses/${course._id}`} className="course-link">
                      View Course Details
                    </Link>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="empty-state">
              <h3>No courses found</h3>
              <p>Try adjusting your search criteria or check back later for new courses.</p>
            </div>
          )}

          {meta.totalPages > 1 && (
            <div className="pagination">
              <button
                type="button"
                onClick={() => updateParams({ page: Math.max(1, page - 1) })}
                disabled={page <= 1}
                className="pagination-button"
              >
                ← Previous
              </button>
              <div className="pagination-info">
                <span>Page {meta.page} of {meta.totalPages}</span>
              </div>
              <button
                type="button"
                onClick={() => updateParams({ page: Math.min(meta.totalPages, page + 1) })}
                disabled={page >= meta.totalPages}
                className="pagination-button"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default CoursesListPage;
