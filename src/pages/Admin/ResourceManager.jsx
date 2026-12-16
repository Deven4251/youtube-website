import { useEffect, useMemo, useState } from "react";
import {
    collection,
    onSnapshot,
    orderBy,
    query,
    deleteDoc,
    doc,
} from "firebase/firestore";

import { auth, db } from "../../firebase/firebase";
import "./ResourceManager.css";

function formatFileSize(bytes = 0) {
    if (bytes < 1024) return `${bytes} Bytes`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatDate(timestamp) {
    if (!timestamp?.toDate) return "Date unavailable";

    return timestamp.toDate().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

function ResourceManager() {
    const [resources, setResources] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [loading, setLoading] = useState(true);
    const [deletingId, setDeletingId] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        const resourcesQuery = query(
            collection(db, "resources"),
            orderBy("createdAt", "desc"),
        );

        const unsubscribe = onSnapshot(
            resourcesQuery,
            (snapshot) => {
                const resourceList = snapshot.docs.map((item) => ({
                    id: item.id,
                    ...item.data(),
                }));

                setResources(resourceList);
                setLoading(false);
                setError("");
            },
            (err) => {
                console.error("Resource loading error:", err);
                setError("Unable to load resources. Check your Firestore rules.");
                setLoading(false);
            },
        );

        return () => unsubscribe();
    }, []);

    const filteredResources = useMemo(() => {
        return resources.filter((resource) => {
            const searchText = search.toLowerCase();

            const matchesSearch =
                resource.title?.toLowerCase().includes(searchText) ||
                resource.fileName?.toLowerCase().includes(searchText) ||
                resource.description?.toLowerCase().includes(searchText);

            const matchesCategory =
                category === "All" || resource.category === category;

            return matchesSearch && matchesCategory;
        });
    }, [resources, search, category]);

    const handleDelete = async (resource) => {
        const confirmed = window.confirm(
            `Are you sure you want to permanently delete "${resource.title}"?`,
        );

        if (!confirmed) return;

        setError("");
        setSuccess("");
        setDeletingId(resource.id);

        try {
            const user = auth.currentUser;

            if (!user) {
                throw new Error("Admin session expired. Please log in again.");
            }

            if (
                resource.provider !== "cloudinary" ||
                !resource.publicId ||
                !["image", "raw"].includes(resource.resourceType)
            ) {
                throw new Error("Cloudinary file information is missing or invalid.");
            }

            const idToken = await user.getIdToken();

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/cloudinary/delete`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${idToken}`,
                    },
                    body: JSON.stringify({
                        publicId: resource.publicId,
                        resourceType: resource.resourceType,
                    }),
                },
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Cloudinary deletion failed.");
            }

            await deleteDoc(doc(db, "resources", resource.id));

            setSuccess(`"${resource.title}" deleted successfully.`);
        } catch (err) {
            console.error("Resource deletion error:", err);
            setError(err.message || "Could not delete this resource.");
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <div className="resource-manager">
            <div className="resource-manager-heading">
                <div>
                    <h2>Manage Resources</h2>
                    <p>View, search and manage your uploaded study materials.</p>
                </div>

                <div className="resource-count">{resources.length} Resources</div>
            </div>

            <div className="resource-toolbar">
                <input
                    type="search"
                    placeholder="Search by title, filename or description..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="All">All Categories</option>
                    <option value="Python">Python</option>
                    <option value="Java">Java</option>
                    <option value="MERN Stack">MERN Stack</option>
                    <option value="DSA">DSA</option>
                    <option value="Other">Other</option>
                </select>
            </div>

            {error && <div className="resource-message error">{error}</div>}
            {success && <div className="resource-message success">{success}</div>}

            {loading ?
                <div className="resource-state">Loading resources...</div>
                : filteredResources.length === 0 ?
                    <div className="resource-state">
                        <h3>No resources found</h3>
                        <p>
                            {resources.length === 0 ?
                                "You haven't uploaded any resources yet."
                                : "Try changing your search or category filter."}
                        </p>
                    </div>
                    : <div className="resource-table-wrapper">
                        <table className="resource-table">
                            <thead>
                                <tr>
                                    <th>Resource</th>
                                    <th>Category</th>
                                    <th>File Details</th>
                                    <th>Uploaded</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredResources.map((resource) => (
                                    <tr key={resource.id}>
                                        <td>
                                            <div className="resource-title-cell">
                                                <strong>{resource.title}</strong>
                                                <small>{resource.fileName}</small>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="resource-category">
                                                {resource.category}
                                            </span>
                                        </td>

                                        <td>
                                            <div className="resource-file-details">
                                                <strong>
                                                    {resource.fileExtension?.toUpperCase() || "FILE"}
                                                </strong>
                                                <small>{formatFileSize(resource.fileSize)}</small>
                                            </div>
                                        </td>

                                        <td>{formatDate(resource.createdAt)}</td>

                                        <td>
                                            <div className="resource-actions">
                                                {resource.fileURL && (
                                                    <a
                                                        href={resource.fileURL}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="resource-view-button"
                                                    >
                                                        View
                                                    </a>
                                                )}

                                                <button
                                                    type="button"
                                                    className="resource-delete-button"
                                                    onClick={() => handleDelete(resource)}
                                                    disabled={deletingId === resource.id}
                                                >
                                                    {deletingId === resource.id ? "Deleting..." : "Delete"}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
            }

            <div className="resource-results">
                Showing {filteredResources.length} of {resources.length} resources
            </div>
        </div>
    );
}

export default ResourceManager;
