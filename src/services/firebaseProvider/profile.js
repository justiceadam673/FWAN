import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../../FireBaseConfig";
import { currentUser } from "./helpers";
import { updateMe as updateAuthProfile } from "./auth";

export const updateMe = updateAuthProfile;

export async function publicProfile(id) {
  const snapshot = await getDoc(doc(db, "users", id));
  if (!snapshot.exists()) return null;
  const data = snapshot.data();
  return { uid: id, name: data.name || "", photoURL: data.photoURL || "", city: data.city || "", state: data.state || "" };
}

export async function update(id, data) {
  const user = currentUser();
  if (!user || user.uid !== id) throw new Error("You can only update your own profile.");
  await updateDoc(doc(db, "users", id), data);
  return { uid: id, ...data };
}

export async function create(data) {
  const user = currentUser();
  if (!user) throw new Error("Please sign in to update your profile.");
  await setDoc(doc(db, "users", user.uid), data, { merge: true });
  return { uid: user.uid, ...data };
}
