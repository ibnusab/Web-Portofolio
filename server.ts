import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { initialCMSData } from "./src/data/initialData.js";
import { CMSData } from "./src/types.js";

const DB_FILE = path.join(process.cwd(), "portfolio_db.json");

function loadDB(): CMSData {
  try {
    if (fs.existsSync(DB_FILE)) {
      const fileData = fs.readFileSync(DB_FILE, "utf-8");
      if (fileData && fileData.trim().length > 0) {
        const parsed = JSON.parse(fileData);
        if (parsed && parsed.profile) {
          if (!parsed.profile.avatarUrls || !Array.isArray(parsed.profile.avatarUrls) || parsed.profile.avatarUrls.length === 0) {
            parsed.profile.avatarUrls = [
              parsed.profile.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
              "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80"
            ];
          }
          return parsed;
        }
      }
    }
  } catch (err) {
    console.error("Failed reading portfolio_db.json, preserving initial seed:", err);
  }
  // Initialize with seed
  saveDB(initialCMSData);
  return initialCMSData;
}

function saveDB(data: CMSData) {
  try {
    const tempFile = DB_FILE + ".tmp";
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), "utf-8");
    fs.renameSync(tempFile, DB_FILE);
  } catch (err) {
    console.error("Failed writing portfolio_db.json:", err);
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
    } catch (e) {
      console.error("Direct fallback save also failed:", e);
    }
  }
}

let dbData = loadDB();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // --- API ROUTES ---

  // Get full portfolio data (Real-time DB sync)
  app.get("/api/portfolio", (_req, res) => {
    dbData = loadDB();
    res.json({ success: true, data: dbData });
  });

  // Save/update complete portfolio data
  app.post("/api/portfolio", (req, res) => {
    try {
      const updatedData: CMSData = req.body;
      if (!updatedData || !updatedData.profile) {
        return res.status(400).json({ success: false, error: "Invalid data payload" });
      }
      dbData = updatedData;
      saveDB(dbData);
      return res.json({ success: true, data: dbData, message: "CMS data updated successfully" });
    } catch (err: any) {
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  // Reset portfolio data to default seed
  app.post("/api/portfolio/reset", (_req, res) => {
    dbData = JSON.parse(JSON.stringify(initialCMSData));
    saveDB(dbData);
    res.json({ success: true, data: dbData, message: "Database reset to initial seed" });
  });

  // Submit contact message (Public form)
  app.post("/api/contacts", (req, res) => {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: "Name, email and message are required" });
    }

    const newMessage = {
      id: "msg-" + Date.now(),
      name,
      email,
      subject: subject || "Contact Form Inquiry",
      message,
      createdAt: new Date().toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" }),
      status: "unread" as const
    };

    dbData.contacts.unshift(newMessage);
    saveDB(dbData);

    return res.json({ success: true, message: "Pesan kamu berhasil terkirim!", data: newMessage });
  });

  // Admin Login Verification
  app.post("/api/auth/login", (req, res) => {
    const { username, password } = req.body;
    // Default admin credentials
    if ((username === "admin" || username === "ibnusabrian" || username === "admin@ibnusabrian.dev") && (password === "admin123" || password === "ibnu2026")) {
      return res.json({
        success: true,
        user: {
          username: "Ibnu Sabrian (Admin)",
          email: "admin@ibnusabrian.dev",
          isAuthenticated: true
        }
      });
    }
    return res.status(401).json({ success: false, error: "Username atau password admin salah!" });
  });

  // --- VITE / STATIC SERVING ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
