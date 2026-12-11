const firebase = require('firebase-admin');

const serviceAccountJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;

if (!serviceAccountJson) {
  throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON is required to use Firebase.');
}

const serviceAccountKey = JSON.parse(serviceAccountJson);

firebase.initializeApp({
  credential: firebase.credential.cert(serviceAccountKey),
  databaseURL: process.env.DATABASE_URL,
});

module.exports = firebase;
