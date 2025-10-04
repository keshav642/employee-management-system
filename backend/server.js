import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

console.log("AUTH0_DOMAIN:", process.env.AUTH0_DOMAIN);
console.log("AUTH0_AUDIENCE:", process.env.AUTH0_AUDIENCE);
console.log("GOOGLE_CLIENT_ID:", process.env.GOOGLE_CLIENT_ID);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.get("/api/test", (req, res) => {
  res.json({ message: "Backend is working!" });
});

const startServer = async () => {
  // Auth0 middleware
  const { checkJwt, addUserInfo } = await import("./middleware/auth0.js");
  const usersModule = await import("./routes/users.js");
  const usersRouter = usersModule.default;
  
  // Google routes
  const googleAuthModule = await import("./routes/googleAuth.js");
  const googleDocsModule = await import("./routes/googleDocs.js");
  const googleAuthRouter = googleAuthModule.default;
  const googleDocsRouter = googleDocsModule.default;
  
  // Leads routes (NEW)
  const leadsModule = await import("./routes/leads.js");
  const leadsRouter = leadsModule.default;
  
  // Auth0 protected route
  app.use("/api/users", checkJwt, addUserInfo, usersRouter);
  
  // Google OAuth routes
  app.use(googleAuthRouter);
  app.use("/api/google/docs", googleDocsRouter);
  
  // Leads routes
  app.use("/api/leads", leadsRouter);
  
  app.use((err, req, res, next) => {
    if (err.name === 'UnauthorizedError') {
      res.status(401).json({ message: 'Invalid token' });
    } else {
      console.error(err);
      res.status(500).json({ message: 'Server error' });
    }
  });
  
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();