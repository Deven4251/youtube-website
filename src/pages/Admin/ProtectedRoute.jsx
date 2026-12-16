import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { Navigate } from "react-router-dom";
import { auth, db } from "../../firebase/firebase";

function ProtectedRoute({ children }) {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setStatus("unauthorized");
        return;
      }

      try {
        const adminRef = doc(db, "admins", user.uid);
        const adminSnapshot = await getDoc(adminRef);

        if (adminSnapshot.exists() && adminSnapshot.data().role === "admin") {
          setStatus("authorized");
        } else {
          await signOut(auth);
          setStatus("unauthorized");
        }
      } catch (error) {
        console.error("Admin verification failed:", error);
        await signOut(auth);
        setStatus("unauthorized");
      }
    });

    return () => unsubscribe();
  }, []);

  if (status === "loading") {
    return (
      <div style={{ color: "white", padding: "40px" }}>
        Verifying admin access...
      </div>
    );
  }

  if (status === "unauthorized") {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
