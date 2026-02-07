import express from "express";
import axios from "axios";
import cors from "cors";
import bodyParser from "body-parser";
import querystring from "querystring";
import { createProxyMiddleware } from "http-proxy-middleware";
import { v4 as uuidv4 } from "uuid";
import session from "express-session";
import cookieParser from "cookie-parser";

/** TODO: Move to environment file */
const spotify_client_id = "";
const spotify_client_secret = "";
const spotify_redirect_uri = "";

const app = express();

app.use(session({
  secret: "super-secret-key",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false, // true in production HTTPS
    maxAge: 3600*1000
  }
}));

app.use(cors({
  origin: ['http://127.0.0.1:4200', 'http://localhost:4200'],
  credentials: true
}));

app.get('/login', async(req, res) => {  
  res.json({"message": "Hello world!"});
})

app.listen(3000, () => console.log('Server running on http://localhost:3000'));