/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;
const DB_FILE = path.join(process.cwd(), "enquiries.json");

// Middleware to parse incoming JSON
app.use(express.json());

// Initialize DB file if it doesn't exist
if (!fs.existsSync(DB_FILE)) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2), "utf8");
    console.log("Created empty enquiries database at:", DB_FILE);
  } catch (error) {
    console.error("Failed to initialize enquiries database file:", error);
  }
}

// Helper functions for Database
function readEnquiries() {
  try {
    if (!fs.existsSync(DB_FILE)) return [];
    const data = fs.readFileSync(DB_FILE, "utf8");
    return JSON.parse(data || "[]");
  } catch (err) {
    console.error("Database reading error:", err);
    return [];
  }
}

function writeEnquiries(data: any[]) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.error("Database writing error:", err);
  }
}

// Custom Auth Middleware
function requireAdminAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  const adminPassword = process.env.ADMIN_PASSWORD || "lallas123";

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized access: Token missing." });
    return;
  }

  const token = authHeader.split(" ")[1];
  if (token !== adminPassword) {
    res.status(403).json({ error: "Access Forbidden: Invalid security key." });
    return;
  }

  next();
}

// ================== API ENDPOINTS ==================

// POST: Add new tour/bus enquiry
app.post("/api/enquiries", (req, res) => {
  try {
    const { name, phone, email, destination, tourType, travelers, travelDate, message } = req.body;

    // Field safety validations
    if (!name || !phone || !destination || !tourType) {
      res.status(400).json({ error: "Required fields are missing: Name, Phone, Destination, and Tour Type are mandatory." });
      return;
    }

    const enquiries = readEnquiries();
    const newEnquiry = {
      id: "enq_" + Math.random().toString(36).substr(2, 9),
      name,
      phone,
      email: email || "No Email Provided",
      destination,
      tourType,
      travelers: Number(travelers) || 1,
      travelDate: travelDate || new Date().toISOString().split("T")[0],
      message: message || "",
      status: "Pending",
      createdAt: new Date().toISOString()
    };

    enquiries.unshift(newEnquiry); // Save most recent at the top
    writeEnquiries(enquiries);

    // Simulated email dispatch console printing
    console.log("=========================================================================");
    console.log("📧 SIMULATED DISPATCH: TRAVEL ENQUIRY TO LALLAS TOURS & TRAVELS");
    console.log(`To Office: lallastourplanners@gmail.com, radhinpulikkuth@gmail.com`);
    console.log(`From Client: ${name} (${phone}) | Email: ${email || "Not specified"}`);
    console.log(`Destination: ${destination} (${tourType})`);
    console.log(`Travelers: ${travelers} | Travel Date: ${travelDate}`);
    console.log(`Client Message: "${message || "None"}"`);
    console.log("Status: Dispatch successful via SMTP simulation");
    console.log("=========================================================================");

    res.status(200).json({ success: true, enquiry: newEnquiry });
  } catch (error: any) {
    console.error("Error creating enquiry:", error);
    res.status(500).json({ error: "Internal server error while processing your quote request." });
  }
});

// GET: Fetch all enquiries (Admin Authorized Only)
app.get("/api/enquiries", requireAdminAuth, (req, res) => {
  try {
    const list = readEnquiries();
    res.status(200).json({ success: true, enquiries: list });
  } catch (error) {
    res.status(500).json({ error: "Internal server error fetching quotes." });
  }
});

// PUT: Update status of enquiry (Admin Authorized)
app.put("/api/enquiries/:id", requireAdminAuth, (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["Pending", "Contacted", "Confirmed", "Cancelled"].includes(status)) {
      res.status(400).json({ error: "Invalid status code provided." });
      return;
    }

    const list = readEnquiries();
    const index = list.findIndex((e: any) => e.id === id);

    if (index === -1) {
      res.status(404).json({ error: "Requested enquiry not found." });
      return;
    }

    list[index].status = status;
    writeEnquiries(list);

    res.status(200).json({ success: true, enquiry: list[index] });
  } catch (error) {
    res.status(500).json({ error: "Internal server error updating enquiry status." });
  }
});

// DELETE: Remove an enquiry (Admin Authorized)
app.delete("/api/enquiries/:id", requireAdminAuth, (req, res) => {
  try {
    const { id } = req.params;
    const list = readEnquiries();
    const filtered = list.filter((e: any) => e.id !== id);

    if (list.length === filtered.length) {
      res.status(404).json({ error: "Booking enquiry not found." });
      return;
    }

    writeEnquiries(filtered);
    res.status(200).json({ success: true, message: "Enquiry successfully deleted." });
  } catch (error) {
    res.status(500).json({ error: "Internal server error deleting enquiry." });
  }
});

// GET: Validate administrator token
app.post("/api/admin/validate", (req, res) => {
  const { password } = req.body;
  const adminPassword = process.env.ADMIN_PASSWORD || "lallas123";

  if (password === adminPassword) {
    res.status(200).json({ success: true });
  } else {
    res.status(401).json({ error: "Invalid password key" });
  }
});

// ==================== VITE INTERACTION LAYER ====================

async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated successfully.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production assets from:", distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Lallas Tours App running dynamically at http://0.0.0.0:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Critical server boot error:", err);
});
