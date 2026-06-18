import express from 'express';
import router from './routes/index.js';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import hpp from 'hpp';
import errorHandlerMiddleware from './middlewares/error.handler.middleware.js';
import rateLimit from 'express-rate-limit';

const app = express();

/** Hide tech stack */
app.disable('x-powered-by');

/** Trust Proxy */
/** When behind reverse proxy, trust proxy for correct IPs */
app.set('trust proxy', 1);

/** Helmet set security headers, by default express does not set headers. */
app.use(
  helmet({
    /** Allow authorization headers, by default express does not set headers */
    crossOriginResourcePolicy: {
      policy: 'cross-origin',
    },
  }),
);

/** Allow frontend origins */
/** Tells browser which external origin can talk to the APIs */
app.use(
  cors({
    /** Allow requests from any origin */
    origin: true,

    /** Specify which HTTP methods are allowed for cross-origin requests */
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],

    /** Specify which request headers clients are allowed to send */
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);

/** Protection from HTTP Parameter Pollution Attacks */
/** Sanitize request query, body etc so each parameter has single value */
app.use(hpp());

/** Parsers */
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/** Compress the responses before sending to the client */
/** Reduce bandwidth- saves server cost and speed up response time */
/** Note- Avoid compressing already compressed formats (image, videos, zip) */
app.use(compression());

/** Basic rate limiting per IP */
/** Without rate limiting hackers can span the APIs */
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    legacyHeaders: false,
    standardHeaders: true,
  }),
);

/** Mount APIs */
app.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));
app.use('/api', router);

/** 404 error handler for unknown routes */
app.use((req, res) =>
  res.status(404).json({
    message: `Route not found ${req.method} ${req.originalUrl}`,
  }),
);

/** Centralized error handler */
app.use(errorHandlerMiddleware);

export default app;
