import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../../firebase/firebase";
import "./UploadResource.css";

const API_URL = import.meta.env.VITE_API_URL;

const categories = ["Python", "Java", "MERN Stack", "DSA", "Other"];

const allowedExtensions = [
    "pdf",
    "png",
    "jpg",
    "jpeg",
    "webp",
    "gif",
    "py",
    "java",
    "js",
    "jsx",
    "ts",
    "tsx",
    "html",
    "css",
    "json",
    "zip",
    "txt",
    "md",
];

const MAX_FILE_SIZE = 20 * 1024 * 1024;

function getResourceType(extension) {
    return ["png", "jpg", "jpeg", "webp", "gif"].includes(extension) ? "image" : (
        "raw"
    );
}

function UploadResource({ onUploaded }) {
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "Python",
    });

    const [file, setFile] = useState(null);
    const [progress, setProgress] = useState(0);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files?.[0];

        setError("");
        setMessage("");
        setFile(null);
        setProgress(0);

        if (!selectedFile) return;

        const extension = selectedFile.name.split(".").pop().toLowerCase();

        if (!allowedExtensions.includes(extension)) {
            setError("This file format is not supported.");
            e.target.value = "";
            return;
        }

        if (selectedFile.size > MAX_FILE_SIZE) {
            setError("Maximum file size allowed is 20 MB.");
            e.target.value = "";
            return;
        }

        if (selectedFile.size === 0) {
            setError("Empty files cannot be uploaded.");
            e.target.value = "";
            return;
        }

        setFile(selectedFile);
    };

    const getUploadSignature = async (resourceType, user) => {
        const idToken = await user.getIdToken();

        const response = await fetch(`${API_URL}/api/cloudinary/sign-upload`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${idToken}`,
            },
            body: JSON.stringify({ resourceType }),
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Could not generate upload signature.");
        }

        return result;
    };

    const uploadToCloudinary = (signatureData, selectedFile) => {
        return new Promise((resolve, reject) => {
            const { cloudName, apiKey, timestamp, folder, signature, resourceType } =
                signatureData;

            const xhr = new XMLHttpRequest();

            const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;

            const uploadData = new FormData();

            uploadData.append("file", selectedFile);
            uploadData.append("api_key", apiKey);
            uploadData.append("timestamp", timestamp);
            uploadData.append("folder", folder);
            uploadData.append("signature", signature);

            xhr.open("POST", uploadUrl);

            xhr.upload.onprogress = (event) => {
                if (event.lengthComputable) {
                    setProgress(Math.round((event.loaded / event.total) * 100));
                }
            };

            xhr.onload = () => {
                let result;

                try {
                    result = JSON.parse(xhr.responseText);
                } catch {
                    reject(new Error("Invalid response from Cloudinary."));
                    return;
                }

                if (xhr.status >= 200 && xhr.status < 300) {
                    resolve(result);
                } else {
                    reject(
                        new Error(result.error?.message || "Cloudinary upload failed."),
                    );
                }
            };

            xhr.onerror = () => {
                reject(new Error("Network error during file upload."));
            };

            xhr.onabort = () => {
                reject(new Error("Upload was cancelled."));
            };

            xhr.send(uploadData);
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setMessage("");

        if (!formData.title.trim()) {
            setError("Please enter a resource title.");
            return;
        }

        if (!file) {
            setError("Please select a file.");
            return;
        }

        if (!auth.currentUser) {
            setError("Admin session expired. Please log in again.");
            return;
        }

        if (!API_URL) {
            setError("API URL is missing. Check your root .env file.");
            return;
        }

        setUploading(true);
        setProgress(0);

        let uploadedResource = null;

        try {
            const user = auth.currentUser;

            const extension = file.name.split(".").pop().toLowerCase();

            const resourceType = getResourceType(extension);

            // Step 1: Request secure upload signature
            const signatureData = await getUploadSignature(resourceType, user);

            // Step 2: Upload directly to Cloudinary
            uploadedResource = await uploadToCloudinary(signatureData, file);

            // Step 3: Save metadata in Firestore
            await addDoc(collection(db, "resources"), {
                title: formData.title.trim(),
                description: formData.description.trim(),
                category: formData.category,

                fileName: file.name,
                fileURL: uploadedResource.secure_url,
                publicId: uploadedResource.public_id,
                resourceType: uploadedResource.resource_type,

                provider: "cloudinary",
                fileType: file.type || "application/octet-stream",
                fileSize: file.size,
                fileExtension: extension,

                uploadedBy: user.uid,
                published: true,
                createdAt: serverTimestamp(),
            });

            setMessage("Resource uploaded successfully!");

            setFormData({
                title: "",
                description: "",
                category: "Python",
            });

            setFile(null);
            setProgress(100);

            const fileInput = document.getElementById("resource-file");
            if (fileInput) fileInput.value = "";

            if (onUploaded) onUploaded();
        } catch (err) {
            console.error("Resource upload error:", err);

            // Clean up Cloudinary file if Firestore save fails
            if (uploadedResource?.public_id) {
                try {
                    const idToken = await auth.currentUser?.getIdToken();

                    if (idToken) {
                        await fetch(`${API_URL}/api/cloudinary/delete`, {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: `Bearer ${idToken}`,
                            },
                            body: JSON.stringify({
                                publicId: uploadedResource.public_id,
                                resourceType: uploadedResource.resource_type,
                            }),
                        });
                    }
                } catch (cleanupError) {
                    console.error("Cloudinary cleanup error:", cleanupError);
                }
            }

            setError(err.message || "Resource upload failed.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="upload-resource">
            <div className="upload-heading">
                <h2>Upload Learning Resource</h2>
                <p>Upload notes, code files and study materials.</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="upload-field">
                    <label htmlFor="resource-title">Resource Title</label>
                    <input
                        id="resource-title"
                        type="text"
                        name="title"
                        placeholder="Example: Python Complete Notes"
                        value={formData.title}
                        onChange={handleChange}
                        maxLength={120}
                        required
                        disabled={uploading}
                    />
                </div>

                <div className="upload-field">
                    <label htmlFor="resource-description">Description</label>
                    <textarea
                        id="resource-description"
                        name="description"
                        placeholder="Write a short description..."
                        value={formData.description}
                        onChange={handleChange}
                        rows="4"
                        maxLength={1000}
                        disabled={uploading}
                    />
                </div>

                <div className="upload-field">
                    <label htmlFor="resource-category">Category</label>
                    <select
                        id="resource-category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        disabled={uploading}
                    >
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="upload-field">
                    <label htmlFor="resource-file">Select File</label>
                    <input
                        id="resource-file"
                        type="file"
                        onChange={handleFileChange}
                        disabled={uploading}
                        accept={allowedExtensions.map((ext) => `.${ext}`).join(",")}
                        required
                    />
                    <small>
                        PDF, images, Python, Java, JavaScript, ZIP and text files. Maximum
                        size: 20 MB.
                    </small>
                </div>

                {file && (
                    <div className="selected-file">
                        <strong>Selected:</strong> {file.name}
                        <span>{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                    </div>
                )}

                {uploading && (
                    <div className="upload-progress">
                        <div className="progress-info">
                            <span>Uploading...</span>
                            <span>{progress}%</span>
                        </div>

                        <div className="progress-track">
                            <div
                                className="progress-fill"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>
                )}

                {error && <div className="upload-error">{error}</div>}
                {message && <div className="upload-success">{message}</div>}

                <button type="submit" className="upload-submit" disabled={uploading}>
                    {uploading ? "Uploading..." : "Upload Resource"}
                </button>
            </form>
        </div>
    );
}

export default UploadResource;
