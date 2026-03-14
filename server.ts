import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for orders
  app.post("/api/order", async (req, res) => {
    const { order } = req.body;
    console.log("New Order Received:", order);

    // In a real app, you'd use real SMTP credentials here.
    // For this demo, we'll log the intention to send an email.
    const transporter = nodemailer.createTransport({
      jsonTransport: true // Mock transport that returns the message as JSON
    });

    const mailOptions = {
      from: '"Chronos Boutique" <noreply@chronos.com>',
      to: "alvin.rudra@gmail.com",
      subject: `New Order from ${order.customerName}`,
      text: `New order received!\n\nCustomer: ${order.customerName}\nEmail: ${order.customerEmail}\nTotal: $${order.totalAmount}\nItems: ${order.items.map((i: any) => `${i.name} (x${i.quantity})`).join(", ")}`,
      html: `
        <h1>New Order Received</h1>
        <p><strong>Customer:</strong> ${order.customerName}</p>
        <p><strong>Email:</strong> ${order.customerEmail}</p>
        <p><strong>Total:</strong> $${order.totalAmount}</p>
        <h3>Items:</h3>
        <ul>
          ${order.items.map((i: any) => `<li>${i.name} (x${i.quantity}) - $${i.price}</li>`).join("")}
        </ul>
      `
    };

    try {
      const info = await transporter.sendMail(mailOptions);
      console.log("Order email 'sent' to alvin.rudra@gmail.com:", info.message);
      res.json({ success: true, message: "Order placed and notification sent." });
    } catch (error) {
      console.error("Error sending order email:", error);
      res.status(500).json({ success: false, error: "Failed to send notification." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
