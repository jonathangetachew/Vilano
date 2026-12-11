require('custom-env').env(true);

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const DEFAULT_ALLOWED_ORIGINS = [
  'http://localhost:5000',
  'http://localhost:8080',
  'https://vilano.vercel.app',
];
const JSON_BODY_LIMIT = '10kb';

function getPort(value = process.env.PORT) {
  if (value === undefined || value === '') return 3000;

  const port = Number(value);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer between 1 and 65535.');
  }
  return port;
}

function getAllowedOrigins(value = process.env.CORS_ORIGINS) {
  if (value === undefined) return DEFAULT_ALLOWED_ORIGINS;
  return value
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

async function getServices() {
  return [
    'Apple',
    'LinkenIn',
    'Amazon',
    'Instagram',
    'Snapchat',
    'Twitter',
    'Facebook',
    'Microsoft',
    'Google',
    'TikTok',
    'Twitch',
    'Discord',
  ];
}

const app = express();
const allowedOrigins = getAllowedOrigins();

app.disable('x-powered-by');
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'none'"],
        baseUri: ["'none'"],
        formAction: ["'none'"],
        frameAncestors: ["'none'"],
      },
    },
  })
);
app.use(
  cors({
    origin(origin, callback) {
      // Requests without an Origin header are non-browser clients and remain allowed.
      callback(null, !origin || allowedOrigins.includes(origin));
    },
    optionsSuccessStatus: 200,
  })
);
app.use(express.json({ limit: JSON_BODY_LIMIT }));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// This API currently has no external dependencies required for readiness.
app.get('/ready', (req, res) => {
  res.json({ status: 'ready' });
});

app.get('/', (req, res) => {
  res.json({ message: "Hello: I'm working" });
});

// The service list is public; password derivation stays in the browser.
app.get('/services', async (req, res, next) => {
  try {
    res.json((await getServices()).sort());
  } catch (error) {
    next(error);
  }
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);

  if (error.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request body is too large.' });
  }

  if (error.type === 'entity.parse.failed') {
    return res
      .status(400)
      .json({ error: 'Request body must contain valid JSON.' });
  }

  // eslint-disable-next-line no-console
  console.error(error);
  return res.status(500).json({ error: 'Internal server error' });
});

if (require.main === module) {
  const port = getPort();
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`App running on http://localhost:${port}`);
  });
}

// Vercel's Node runtime requires the exported default to be a server or handler.
module.exports = app;
module.exports.getAllowedOrigins = getAllowedOrigins;
module.exports.getPort = getPort;
module.exports.getServices = getServices;
