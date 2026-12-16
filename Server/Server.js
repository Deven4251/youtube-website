/* eslint-disable no-undef */
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initializeApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { v2 as cloudinary } from "cloudinary";

dotenv.config();

const requiredEnv = [
  "FIREBASE_PROJECT_ID",
  "FIREBASE_CLIENT_EMAIL",
  "FIREBASE_PRIVATE_KEY",
  "CLOUDINARY_CLOUD_NAME",
  "CLOUDINARY_API_KEY",
  "CLOUDINARY_API_SECRET",
];

const missingEnv = requiredEnv.filter((key) => !process.env[key]);

if (missingEnv.length > 0) {
  console.error("Missing environment variables:", missingEnv.join(", "));
  process.exit(1);
}

const app = express();

app.use(express.json({ limit: "1mb" }));

const allowedOrigins = ["http://localhost:5173", process.env.CLIENT_URL]
  .filter(Boolean)
  .map((origin) => origin.replace(/\/$/, ""));

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ""))) {
        return callback(null, true);
      }

      return callback(new Error("Origin not allowed by CORS"));
    },
  }),
);

// Firebase Admin initialization
// Firebase Admin initialization
initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, "\n"),
  }),
});

// Firebase services
const auth = getAuth();
const db = getFirestore();

// Cloudinary initialization
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Verify Firebase token and admin role
async function verifyAdmin(req, res, next) {
  try {
    const authorization = req.headers.authorization;

    if (!authorization?.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Authentication token missing",
      });
    }

    const idToken = authorization.slice(7);
    const decodedToken = await auth.verifyIdToken(idToken);

    const adminDoc = await db.collection("admins").doc(decodedToken.uid).get();

    if (!adminDoc.exists || adminDoc.data()?.role !== "admin") {
      return res.status(403).json({
        message: "Admin access required",
      });
    }

    req.adminUid = decodedToken.uid;
    next();
  } catch (error) {
    console.error("Admin verification error:", error.message);

    return res.status(401).json({
      message: "Invalid or expired authentication token",
    });
  }
}

// Backend health check
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "THE OG DEV API is running",
  });
});

// Generate Cloudinary upload signature
app.post("/api/cloudinary/sign-upload", verifyAdmin, (req, res) => {
  try {
    const { resourceType } = req.body;

    if (!["image", "raw"].includes(resourceType)) {
      return res.status(400).json({
        message: "Invalid resource type",
      });
    }

    const timestamp = Math.round(Date.now() / 1000);
    const folder = `the-og-dev/resources/${req.adminUid}`;

    const signature = cloudinary.utils.api_sign_request(
      {
        timestamp,
        folder,
      },
      process.env.CLOUDINARY_API_SECRET,
    );

    return res.json({
      timestamp,
      folder,
      signature,
      apiKey: process.env.CLOUDINARY_API_KEY,
      cloudName: process.env.CLOUDINARY_CLOUD_NAME,
      resourceType,
    });
  } catch (error) {
    console.error("Upload signature error:", error);

    return res.status(500).json({
      message: "Could not generate upload signature",
    });
  }
});

// Delete a Cloudinary resource
app.post("/api/cloudinary/delete", verifyAdmin, async (req, res) => {
  try {
    const { publicId, resourceType } = req.body;

    const allowedFolder = `the-og-dev/resources/${req.adminUid}/`;

    if (
      typeof publicId !== "string" ||
      !publicId.startsWith(allowedFolder) ||
      !["image", "raw"].includes(resourceType)
    ) {
      return res.status(400).json({
        message: "Invalid resource details",
      });
    }

    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: resourceType,
      invalidate: true,
    });

    if (result.result !== "ok" && result.result !== "not found") {
      return res.status(400).json({
        message: "Cloudinary could not delete this resource",
      });
    }

    return res.json({
      success: true,
      result: result.result,
    });
  } catch (error) {
    console.error("Cloudinary deletion error:", error);

    return res.status(500).json({
      message: "File deletion failed",
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`THE OG DEV API running at http://localhost:${PORT}`);
});
