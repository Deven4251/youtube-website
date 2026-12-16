import { useState, useEffect } from "react";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../../firebase/firebase";
import ResourceManager from "./ResourceManager";
import UploadResource from "./UploadResource";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [admin, setAdmin] = useState({
    name: "Administrator",
    role: "Super Admin",
    initial: "A",
    photo: null,
  });

  // Get username from Firebase
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) return;

      let username = currentUser.displayName;
      let role = "Super Admin";

      // 1. Try Firestore users/{uid} -> username / name / role
      try {
        const snap = await getDoc(doc(db, "users", currentUser.uid));
        if (snap.exists()) {
          const data = snap.data();
          username = data.username || data.name || username;
          role = data.role || role;
        }
      } catch (err) {
        console.log("Firestore profile not found, using Auth data", err);
      }

      // 2. Fallback: email prefix if no username/displayName
      if (!username && currentUser.email) {
        username = currentUser.email.split("@")[0];
      }

      setAdmin({
        name: username || "Administrator",
        role: role,
        initial: (username || "A").charAt(0).toUpperCase(),
        photo: currentUser.photoURL || null,
      });
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      window.location.href = "/admin/login";
    } catch (error) {
      console.error("Logout error:", error);
      alert("Unable to log out. Please try again.");
    }
  };

  const menuItems = [
    { id: "overview", label: "Overview", icon: "⌂" },
    { id: "upload", label: "Upload Resources", icon: "↑" },
    { id: "resources", label: "Manage Resources", icon: "▤" },
  ];

  return (
    <div className="admin-dashboard">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <h2>
            THE OG <span>DEV.</span>
          </h2>
          <p>ADMIN PANEL</p>
        </div>

        <nav className="admin-navigation">
          <p className="admin-nav-heading">MAIN MENU</p>

          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`admin-nav-item ${
                activeTab === item.id ? "active" : ""
              }`}
              onClick={() => setActiveTab(item.id)}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <button className="admin-logout" onClick={handleLogout}>
          <span>↪</span> BHAAG JAA SALE
          
        </button>
      </aside>

      <main className="admin-main">
        <header className="admin-topbar">
          <div>
            <p>THE OG DEV / ADMIN</p>
            <h1>
              {activeTab === "overview" && "Dashboard Overview"}
              {activeTab === "upload" && "Upload Resources"}
              {activeTab === "resources" && "Manage Resources"}
            </h1>
          </div>

          <div className="admin-profile">
            {admin.photo ?
              <img
                src={admin.photo}
                alt={admin.name}
                className="admin-avatar-img"
              />
            : <div className="admin-avatar">{admin.initial}</div>}
            <div>
              <strong>{admin.name}</strong>
              <small>{admin.role}</small>
            </div>
          </div>
        </header>

        <section className="admin-content">
          {activeTab === "overview" && (
            <div className="admin-overview">
              <div className="admin-welcome">
                <span>WELCOME BACK</span>
                <h2>Manage your learning platform.</h2>
                <p>
                  Upload educational materials and manage resources for THE OG
                  DEV students.
                </p>

                <button onClick={() => setActiveTab("upload")}>
                  + Upload New Resource
                </button>
              </div>

              <div className="admin-info-grid">
                <div className="admin-info-card">
                  <span>PLATFORM</span>
                  <h3>THE OG DEV</h3>
                  <p>Educational website</p>
                </div>

                <div className="admin-info-card">
                  <span>FILE STORAGE</span>
                  <h3>Cloudinary</h3>
                  <p>Secure signed uploads</p>
                </div>

                <div className="admin-info-card">
                  <span>DATABASE</span>
                  <h3>Firestore</h3>
                  <p>Resource metadata</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "upload" && (
            <UploadResource
              onUploaded={() => {
                setActiveTab("resources");
              }}
            />
          )}

          {activeTab === "resources" && <ResourceManager />}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;
