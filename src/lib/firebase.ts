import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  getDocs,
  onSnapshot,
  query,
  writeBatch
} from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import configJson from '../../firebase-applet-config.json';
import { UserProfile, ProductItem, Order, BulkRequirement, AppNotification } from '../types';

export const firebaseConfig = {
  projectId: configJson.projectId,
  appId: configJson.appId,
  apiKey: configJson.apiKey,
  authDomain: configJson.authDomain,
  firestoreDatabaseId: configJson.firestoreDatabaseId,
  storageBucket: configJson.storageBucket,
  messagingSenderId: configJson.messagingSenderId,
};

// Initialize Firebase App
export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Initialize Firestore Database with databaseId
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId || '(default)');

// Initialize Auth
export const auth = getAuth(app);

// Firestore Collection Names
export const COLLECTIONS = {
  USERS: 'users',
  PRODUCTS: 'products',
  ORDERS: 'orders',
  BULK_REQUIREMENTS: 'bulk_requirements',
  NOTIFICATIONS: 'notifications'
} as const;

// Helper Services for Firestore persistence & real-time sync
export const firestoreService = {
  // Sync Users Realtime
  subscribeUsers: (callback: (users: UserProfile[]) => void) => {
    const q = query(collection(db, COLLECTIONS.USERS));
    return onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const users = snapshot.docs.map((doc) => doc.data() as UserProfile);
          callback(users);
        }
      },
      (error) => {
        console.warn('Firestore users subscription notice:', error.message);
      }
    );
  },

  // Save/Update User
  saveUser: async (user: UserProfile) => {
    try {
      const userRef = doc(db, COLLECTIONS.USERS, user.id);
      await setDoc(userRef, user, { merge: true });
    } catch (e) {
      console.warn('Failed to save user to Firestore:', e);
    }
  },

  // Sync Products Realtime
  subscribeProducts: (callback: (products: ProductItem[]) => void) => {
    const q = query(collection(db, COLLECTIONS.PRODUCTS));
    return onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const products = snapshot.docs.map((doc) => doc.data() as ProductItem);
          callback(products);
        }
      },
      (error) => {
        console.warn('Firestore products subscription notice:', error.message);
      }
    );
  },

  // Save/Update Product
  saveProduct: async (product: ProductItem) => {
    try {
      const prodRef = doc(db, COLLECTIONS.PRODUCTS, product.id);
      await setDoc(prodRef, product, { merge: true });
    } catch (e) {
      console.warn('Failed to save product to Firestore:', e);
    }
  },

  // Sync Orders Realtime
  subscribeOrders: (callback: (orders: Order[]) => void) => {
    const q = query(collection(db, COLLECTIONS.ORDERS));
    return onSnapshot(
      q,
      (snapshot) => {
        const orders = snapshot.docs.map((doc) => doc.data() as Order);
        // Sort descending by createdAt
        orders.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        callback(orders);
      },
      (error) => {
        console.warn('Firestore orders subscription notice:', error.message);
      }
    );
  },

  // Save/Update Order
  saveOrder: async (order: Order) => {
    try {
      const orderRef = doc(db, COLLECTIONS.ORDERS, order.id);
      await setDoc(orderRef, order, { merge: true });
    } catch (e) {
      console.warn('Failed to save order to Firestore:', e);
    }
  },

  // Sync Bulk Requirements Realtime
  subscribeBulkRequirements: (callback: (reqs: BulkRequirement[]) => void) => {
    const q = query(collection(db, COLLECTIONS.BULK_REQUIREMENTS));
    return onSnapshot(
      q,
      (snapshot) => {
        const reqs = snapshot.docs.map((doc) => doc.data() as BulkRequirement);
        reqs.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        callback(reqs);
      },
      (error) => {
        console.warn('Firestore bulk requirements subscription notice:', error.message);
      }
    );
  },

  // Save/Update Bulk Requirement
  saveBulkRequirement: async (requirement: BulkRequirement) => {
    try {
      const reqRef = doc(db, COLLECTIONS.BULK_REQUIREMENTS, requirement.id);
      await setDoc(reqRef, requirement, { merge: true });
    } catch (e) {
      console.warn('Failed to save bulk requirement to Firestore:', e);
    }
  },

  // Sync Notifications Realtime
  subscribeNotifications: (userId: string, callback: (notifs: AppNotification[]) => void) => {
    const q = query(collection(db, COLLECTIONS.NOTIFICATIONS));
    return onSnapshot(
      q,
      (snapshot) => {
        const all = snapshot.docs.map((doc) => doc.data() as AppNotification);
        const filtered = all.filter((n) => !userId || n.userId === userId || n.userId === 'all');
        filtered.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
        callback(filtered);
      },
      (error) => {
        console.warn('Firestore notifications subscription notice:', error.message);
      }
    );
  },

  // Save/Update Notification
  saveNotification: async (notification: AppNotification) => {
    try {
      const notifRef = doc(db, COLLECTIONS.NOTIFICATIONS, notification.id);
      await setDoc(notifRef, notification, { merge: true });
    } catch (e) {
      console.warn('Failed to save notification to Firestore:', e);
    }
  },

  // Seed initial marketplace data into Firestore if not present
  seedDatabaseIfEmpty: async (
    initialUsers: UserProfile[],
    initialProducts: ProductItem[],
    initialBulk: BulkRequirement[]
  ) => {
    try {
      const usersSnap = await getDocs(collection(db, COLLECTIONS.USERS));
      if (usersSnap.empty) {
        const batch = writeBatch(db);
        initialUsers.forEach((u) => {
          batch.set(doc(db, COLLECTIONS.USERS, u.id), u);
        });
        initialProducts.forEach((p) => {
          batch.set(doc(db, COLLECTIONS.PRODUCTS, p.id), p);
        });
        initialBulk.forEach((b) => {
          batch.set(doc(db, COLLECTIONS.BULK_REQUIREMENTS, b.id), b);
        });
        await batch.commit();
        console.log('🌱 Firestore successfully seeded with initial marketplace catalogue!');
      }
    } catch (e) {
      console.warn('Firestore database seeding notice:', e);
    }
  }
};
