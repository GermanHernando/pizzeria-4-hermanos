import { getFirestore } from "firebase/firestore";
import { app } from "./config.js";

export {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from "firebase/firestore";

export const db = getFirestore(app);
