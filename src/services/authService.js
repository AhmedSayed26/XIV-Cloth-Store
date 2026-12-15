import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";

import { doc, setDoc, serverTimestamp, getDoc } from "firebase/firestore";
import auth from "../firebase/auth";
import db from "../firebase/firestore";

// Register
export async function registerUser(userData) {

 const { fullName, email, password , phone, address } = userData;

  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email,
    password,
  );

  const user = userCredential.user;

   try {
     await updateProfile(user, {
       displayName: fullName,
     });

     await setDoc(doc(db, "users", user.uid), {
       fullName: fullName.trim(),
       email: email.trim(),
       phone: phone.trim(),
       address: address.trim(),
       createdAt: serverTimestamp(),
     });
   } catch (error) {
     // Delete Auth account if saving profile fails
     await user.delete();
     throw error;
   }

   try {
     await sendEmailVerification(user);
   } catch (error) {
     await signOut(auth);
     throw error;
   }

   await signOut(auth);
   return user;
}

// Login
export async function loginUser(email, password) {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email,
    password,
  );
  const user = userCredential.user;

  if (!user.emailVerified) {
    try {
      await sendEmailVerification(user);
    } finally {
      await signOut(auth);
    }

    const error = new Error(
      "Your email is not verified. A verification email was sent.",
    );

    error.code = "auth/email-not-verified";
    throw error;
  }

  const userRef = doc(db, "users", user.uid);

  try {
    const userSnap = await getDoc(userRef);
    let profile = userSnap.data();

    if (!userSnap.exists()) {
      profile = {
        fullName: user.displayName || "",
        email: user.email || email,
        phone: "",
        address: "",
      };

      await setDoc(userRef, {
        ...profile,
        createdAt: serverTimestamp(),
      });
    }

    return {
      user,
      profile,
    };
  } catch (error) {
    await signOut(auth);
    throw error;
  }
}

// Logout
export async function logoutUser() {
  await signOut(auth);
}
