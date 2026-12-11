require('custom-env').env(true);

const express = require('express');
const cors = require('cors');
// const db = require('./db');

const allowedUrls = [
  'http://localhost:5000',
  'http://localhost:8080',
  'https://vilano.vercel.app',
];

const app = express();
const port = 3000;
const corsOptions = {
  origin: allowedUrls,
  optionsSuccessStatus: 200, // for legacy browser support
};

async function getServices() {
  const services = [
    'Apple',
    'PayPal',
    'LinkenIn',
    'Yahoo',
    'Amazon',
    'Instagram',
    'Snapchat',
    'Twitter',
    'Facebook',
    'Microsoft',
    'Google',
  ];

  // await db
  //   .collection('services')
  //   .get()
  //   .then((querySnapshot) => {
  //     querySnapshot.forEach((doc) => {
  //       services.push(doc.data().service);
  //     });
  //   });

  return services;
}

app.use(cors(corsOptions));

app.get('/', (req, res) => {
  res.json({ message: "Hello: I'm working" });
});

// The service list is public; password derivation stays in the browser.
app.get('/services', async (req, res) => {
  res.json((await getServices()).sort());
});

app.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`App running on http:localhost:${port}`);
});
