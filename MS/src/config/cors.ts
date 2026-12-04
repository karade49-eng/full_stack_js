import cors from "cors";
// defines which frontend applications are allowed to communicate with your backend API.
// process.env.CLIENT_URL → Reads the frontend URL from your backend .env file and || → If CLIENT_URL is missing or empty, use the fallback URL.
// methods: ["GET", "POST", "PUT", "DELETE"] Defines which HTTP methods are allowed for cross-origin requests.
// credentials: true Allows the browser to include credentials in cross-origin requests for eg Cookies, Session information, Authentication cookies(Jwt token)

export const corsOptions = {
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
};

export default cors(corsOptions);