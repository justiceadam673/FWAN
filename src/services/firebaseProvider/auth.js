import {
  createUserWithEmailAndPassword,
  deleteUser,
  applyActionCode,
  confirmPasswordReset,
  EmailAuthProvider,
  reauthenticateWithCredential,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  updatePassword,
} from "firebase/auth";
import { deleteDoc, doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../../FireBaseConfig";

export const currentUser = () => auth.currentUser;

const normalizeUser = (user, data = {}) => ({
  uid: user.uid,
  email: user.email,
  displayName: user.displayName || data.name || "",
  name: data.name || user.displayName || "",
  phone: data.phone || "",
  role: data.role || "",
  ...data,
});

export async function register({ name, email, phone, password, role }) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  const userRef = doc(db, "users", user.uid);
  const userSnap = await getDoc(userRef);

  if (userSnap.exists()) {
    const existingRole = userSnap.data().role;
    await signOut(auth);
    throw new Error(`This email is already registered as a ${existingRole}.`);
  }

  await setDoc(userRef, {
    uid: user.uid,
    name,
    email,
    phone,
    role,
    createdAt: new Date(),
  });
  await sendEmailVerification(user);
  await signOut(auth);
  return { message: "Verification email sent! Please check your inbox.", user: normalizeUser(user, { name, email, phone, role }) };
}

export async function login(email, password, role) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;
  await user.reload();

  if (import.meta.env.VITE_REQUIRE_EMAIL_VERIFICATION === "true" && !user.emailVerified) {
    await signOut(auth);
    const error = new Error("Please verify your email before logging in.");
    error.code = "email_not_verified";
    throw error;
  }

  const userRef = doc(db, "users", user.uid);
  const userSnap = await getDoc(userRef);
  if (!userSnap.exists()) {
    await signOut(auth);
    throw new Error("User record not found in system.");
  }

  const data = userSnap.data();
  if (data.role !== role) {
    await signOut(auth);
    throw new Error(`This email is not registered as a ${role}.`);
  }
  return { user: normalizeUser(user, data), firebaseUser: user };
}

export async function mirrorRegister({ name, email, phone, password, role }) {
  const credential = await createUserWithEmailAndPassword(auth, email, password);
  const user = credential.user;
  const userRef = doc(db, "users", user.uid);
  const userSnap = await getDoc(userRef);
  if (!userSnap.exists()) {
    await setDoc(userRef, { uid: user.uid, name, email, phone, role, createdAt: new Date() });
  }
  await signOut(auth);
  return normalizeUser(user, { name, email, phone, role });
}

export async function mirrorLogin(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const userRef = doc(db, "users", credential.user.uid);
  const userSnap = await getDoc(userRef);
  return normalizeUser(credential.user, userSnap.exists() ? userSnap.data() : {});
}

async function signOutExpressFirebase() {
  if (!auth.currentUser) return;
  try {
    await signOut(auth);
  } catch (error) {
    console.info("Firebase sign-out was unavailable.", error);
  }
}

export async function registerExpressVerification({ email, password }) {
  await signOutExpressFirebase();
  try {
    let user;
    try {
      user = (await createUserWithEmailAndPassword(auth, email, password)).user;
    } catch (error) {
      if (error.code !== "auth/email-already-in-use") throw error;
      user = (await signInWithEmailAndPassword(auth, email, password)).user;
    }

    await user.reload();
    const alreadyVerified = user.emailVerified;
    if (!alreadyVerified) await sendEmailVerification(user);
    return { emailSent: !alreadyVerified, alreadyVerified };
  } finally {
    await signOutExpressFirebase();
  }
}

export async function resendExpressVerification(email, password) {
  await signOutExpressFirebase();
  try {
    let user;
    try {
      user = (await signInWithEmailAndPassword(auth, email, password)).user;
    } catch (error) {
      if (error.code !== "auth/user-not-found") throw error;
      user = (await createUserWithEmailAndPassword(auth, email, password)).user;
    }
    await user.reload();
    if (user.emailVerified) return { emailSent: false, alreadyVerified: true };
    await sendEmailVerification(user);
    return { emailSent: true, alreadyVerified: false };
  } finally {
    await signOutExpressFirebase();
  }
}

export async function checkExpressVerification(email, password) {
  await signOutExpressFirebase();
  try {
    let user;
    try {
      user = (await signInWithEmailAndPassword(auth, email, password)).user;
    } catch (error) {
      if (!["auth/user-not-found", "auth/invalid-credential", "auth/wrong-password"].includes(error.code)) throw error;
      try {
        user = (await createUserWithEmailAndPassword(auth, email, password)).user;
      } catch (createError) {
        if (createError.code === "auth/email-already-in-use") {
          const mismatch = new Error("Sign-in details do not match. Use Forgot password.");
          mismatch.code = "express/password-mismatch";
          throw mismatch;
        }
        throw createError;
      }
      try {
        await sendEmailVerification(user);
        return { emailSent: true, verified: false };
      } catch {
        return { emailSent: false, emailSendFailed: true, verified: false };
      }
    }

    await user.reload();
    if (!user.emailVerified) {
      try {
        await sendEmailVerification(user);
        return { emailSent: true, verified: false };
      } catch {
        return { emailSent: false, emailSendFailed: true, verified: false };
      }
    }
    return { emailSent: false, verified: true, idToken: await user.getIdToken(true) };
  } finally {
    await signOutExpressFirebase();
  }
}

export async function signInExpressFirebase(email, password) {
  await signOutExpressFirebase();
  try {
    const user = (await signInWithEmailAndPassword(auth, email, password)).user;
    await user.reload();
    return { user, idToken: await user.getIdToken(true), emailVerified: user.emailVerified };
  } finally {
    await signOutExpressFirebase();
  }
}

export async function getExpressMigrationProfile(email, password, role) {
  await signOutExpressFirebase();
  try {
    const user = (await signInWithEmailAndPassword(auth, email, password)).user;
    await user.reload();
    const profileSnapshot = await getDoc(doc(db, "users", user.uid));
    if (!profileSnapshot.exists()) throw new Error("Your Firebase profile could not be found. Please contact support.");
    const profile = profileSnapshot.data();
    if (profile.role !== role) throw new Error(`This email is not registered as a ${role}.`);
    return {
      profile: {
        name: profile.name || user.displayName || "",
        email: user.email || email,
        phone: profile.phone || "",
        role: profile.role,
      },
      emailVerified: user.emailVerified,
    };
  } finally {
    await signOutExpressFirebase();
  }
}

export async function mirrorExpressRegistration({ name, email, phone, password, role }, sendVerificationEmail) {
  await signOutExpressFirebase();
  try {
    let user;
    try {
      user = (await createUserWithEmailAndPassword(auth, email, password)).user;
    } catch (error) {
      if (error.code !== "auth/email-already-in-use") throw error;
      user = (await signInWithEmailAndPassword(auth, email, password)).user;
    }

    await setDoc(doc(db, "users", user.uid), { name, email, phone, role }, { merge: true });
    await user.reload();
    const alreadyVerified = user.emailVerified;
    const emailSent = Boolean(sendVerificationEmail && !alreadyVerified);
    if (emailSent) await sendEmailVerification(user);
    return { emailSent, alreadyVerified };
  } finally {
    await signOutExpressFirebase();
  }
}

export async function createAccountWithoutVerification({ name, email, phone, password, role }) {
  await signOutExpressFirebase();
  let user;
  try {
    user = (await createUserWithEmailAndPassword(auth, email, password)).user;
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      name,
      email,
      phone,
      role,
      createdAt: new Date(),
    });
    return normalizeUser(user, { name, email, phone, role });
  } catch (error) {
    if (user) {
      await deleteDoc(doc(db, "users", user.uid)).catch(() => {});
      await deleteUser(user).catch(() => {});
    }
    await signOutExpressFirebase();
    throw error;
  }
}

export async function rollbackExpressRegistration(uid) {
  const user = auth.currentUser;
  await deleteDoc(doc(db, "users", uid)).catch(() => {});
  if (user?.uid === uid) await deleteUser(user).catch(() => {});
  await signOutExpressFirebase();
}

export async function logout() {
  await signOut(auth);
}

export async function me() {
  const user = auth.currentUser;
  if (!user) return null;
  const userSnap = await getDoc(doc(db, "users", user.uid));
  return normalizeUser(user, userSnap.exists() ? userSnap.data() : {});
}

export async function forgotPassword(email) {
  await sendPasswordResetEmail(auth, email);
  return { message: "Password reset link sent! Check your inbox." };
}

export async function verifyEmail(code) {
  await applyActionCode(auth, code);
  return { message: "Email verified successfully." };
}

export async function resendVerification() {
  if (!auth.currentUser) throw new Error("Sign in before requesting another verification email.");
  await sendEmailVerification(auth.currentUser);
  return { message: "Verification email sent." };
}

export async function resetPassword(code, password) {
  await confirmPasswordReset(auth, code, password);
  return { message: "Password reset successfully." };
}

export async function changePassword(currentPassword, newPassword) {
  const user = auth.currentUser;
  if (!user?.email) throw new Error("Please sign in to change your password.");
  const credential = EmailAuthProvider.credential(user.email, currentPassword);
  await reauthenticateWithCredential(user, credential);
  await updatePassword(user, newPassword);
  return { message: "Password changed successfully." };
}

export async function updateMe(data) {
  const user = auth.currentUser;
  if (!user) throw new Error("Please sign in to update your profile.");
  await setDoc(doc(db, "users", user.uid), data, { merge: true });
  if (data.name) await updateProfile(user, { displayName: data.name });
  return { ...(await me()), ...data };
}
