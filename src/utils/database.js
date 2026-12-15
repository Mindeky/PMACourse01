const DB_URL = process.env.EXPO_PUBLIC_FIREBASE_AUTH_URL;
const API_KEY = process.env.EXPO_PUBLIC_FIREBASE_API_KEY;

const user = {
    email: "ahoj@domovnik.com",
    password: "heslo",
    meno: "Meno",
}

async function auth(user) {
    const response = await fetch()}