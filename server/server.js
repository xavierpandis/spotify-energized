import express from "express";
import axios from "axios";
import cors from "cors";
import bodyParser from "body-parser";
import querystring from "querystring";
import { createProxyMiddleware } from "http-proxy-middleware";
import { v4 as uuidv4 } from "uuid";
import session from "express-session";
import cookieParser from "cookie-parser";

const spotify_client_id = process.env.SPOTIFY_CLIENT_ID;
const spotify_client_secret = process.env.SPOTIFY_CLIENT_SECRET;
const spotify_redirect_uri = process.env.SPOTIFY_REDIRECT_URI;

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

app.listen(process.env.PORT, () => console.log(`Server running on http://localhost:${process.env.PORT}`));