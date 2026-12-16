import { useEffect, useMemo, useRef, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";

import { db } from "../../firebase/firebase";
import "./Resources.css";

function Resources() {
  const [resources, setResources] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const initialCategorySelected = useRef(false);

  // Fetch published resources from Firestore
  useEffect(() => {
    const resourcesQuery = query(
      collection(db, "resources"),
      where("published", "==", true),
    );

    const unsubscribe = onSnapshot(
      resourcesQuery,
      (snapshot) => {
        const uploadedResources = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        }));

        uploadedResources.sort((a, b) => {
          const dateA = a.createdAt?.toMillis?.() || 0;
          const dateB = b.createdAt?.toMillis?.() || 0;

          return dateB - dateA;
        });

        setResources(uploadedResources);
        setLoading(false);
        setError("");
      },
      (err) => {
        console.error("Failed to load resources:", err);
        setError("Unable to load resources. Please try again later.");
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, []);

  // Get unique categories dynamically
  const categories = useMemo(() => {
    return [
      ...new Set(
        resources.map((resource) => resource.category).filter(Boolean),
      ),
    ].sort();
  }, [resources]);

  // Randomly select one category on initial load
  useEffect(() => {
    if (loading || initialCategorySelected.current || categories.length === 0) {
      return;
    }

    const randomIndex = Math.floor(Math.random() * categories.length);

    setSelectedCategory(categories[randomIndex]);

    initialCategorySelected.current = true;
  }, [loading, categories]);

  // Filter resources by selected category
  const filteredResources = useMemo(() => {
    if (!selectedCategory) return [];

    return resources.filter(
      (resource) => resource.category === selectedCategory,
    );
  }, [resources, selectedCategory]);

  // Format file size
  function formatFileSize(bytes) {
    if (!bytes) return "File";

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  // File icons
  function getFileIcon(extension) {
    const ext = (extension || "").toLowerCase();

    if (ext === "pdf") return "📕";

    if (["png", "jpg", "jpeg", "webp", "gif"].includes(ext)) {
      return "🖼️";
    }

    if (["zip", "rar"].includes(ext)) {
      return "📦";
    }

    if (["java", "py", "js", "jsx", "ts", "tsx"].includes(ext)) {
      return "💻";
    }

    return "📄";
  }

  return (
    <section className="resources-section" id="resources">
      <div className="resources-container">
        {/* Section Heading */}
        <div className="resources-heading">
          <span className="resources-tag">LEARN & GROW</span>

          <h2>
            Study <span>Materials</span>
          </h2>

          <p>
            Explore programming notes, study materials, code files, and
            resources to improve your development skills.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <p className="resources-message">Loading study materials...</p>
        )}

        {/* Error */}
        {error && <p className="resources-message resources-error">{error}</p>}

        {/* No Resources */}
        {!loading && !error && categories.length === 0 && (
          <div className="resources-empty">
            <div className="resource-icon">📚</div>
            <h3>No study materials available</h3>
            <p>New study materials will appear here soon.</p>
          </div>
        )}

        {/* Category Filter and Resources */}
        {!loading && !error && categories.length > 0 && (
          <>
            <div className="resources-filter">
              <label htmlFor="resource-category">Select Your Subject</label>

              <select
                id="resource-category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Selected Category Heading */}
            <div className="resources-results-heading">
              <h3>{selectedCategory} Notes</h3>

              <span>
                {filteredResources.length}{" "}
                {filteredResources.length === 1 ? "Resource" : "Resources"}
              </span>
            </div>

            {/* No Notes in Selected Category */}
            {filteredResources.length === 0 && (
              <div className="resources-empty">
                <div className="resource-icon">📂</div>
                <h3>No notes found</h3>
                <p>No published materials are available in this category.</p>
              </div>
            )}

            {/* Filtered Resource Cards */}
            {filteredResources.length > 0 && (
              <div className="resources-grid">
                {filteredResources.map((resource) => (
                  <article className="resource-card" key={resource.id}>
                    <div className="resource-top">
                      <div className="resource-icon">
                        {getFileIcon(resource.fileExtension)}
                      </div>

                      <span className="resource-category">
                        {resource.category}
                      </span>
                    </div>

                    <h3>{resource.title}</h3>

                    <p>
                      {resource.description ||
                        "Study material uploaded by THE OG DEV."}
                    </p>

                    <div className="resource-file-info">
                      <span>
                        {resource.fileExtension?.toUpperCase() || "FILE"}
                      </span>

                      <span>{formatFileSize(resource.fileSize)}</span>
                    </div>

                    <a
                      href={resource.fileURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="resource-link"
                    >
                      View / Download <span>↗</span>
                    </a>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default Resources;
