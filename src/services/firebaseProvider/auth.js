import {
  createUserWithEmailAndPassword,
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
import { doc, getDoc, setDoc } from "firebase/firestore";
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

  if (!user.emailVerified) {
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
  await sendEmailVerification(user);
  await signOut(auth);
  return normalizeUser(user, { name, email, phone, role });
}

export async function mirrorLogin(email, password) {
  const credential = await signInWithEmailAndPassword(auth, email, password);
  const userRef = doc(db, "users", credential.user.uid);
  const userSnap = await getDoc(userRef);
  return normalizeUser(credential.user, userSnap.exists() ? userSnap.data() : {});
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
