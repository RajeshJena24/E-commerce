// server/controllers/auth.js
import admin from 'firebase-admin'


if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault() // or admin.credential.cert(serviceAccount)
  });
}

export const googleAuth = async (req, res) => {
  const { token } = req.body;

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    const { name, email, picture, uid } = decoded;
    

    // Optional: Check/create user in your DB

    res.json({ name, email, picture, role: 'buyer' }); // Or get role from DB
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};
