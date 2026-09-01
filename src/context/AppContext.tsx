import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import {
  Language,
  UserProfile,
  UserRole,
  BuyerType,
  ProductItem,
  CartItem,
  Order,
  OrderStatus,
  BulkRequirement,
  SellerResponse,
  LocationCoordinates,
  AppNotification
} from '../types';
import { soundEffects } from '../utils/audio';
import { firestoreService } from '../lib/firebase';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  currentUser: UserProfile | null;
  allUsers: UserProfile[];
  isAuthenticated: boolean;
  isOnboarded: boolean;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  products: ProductItem[];
  cart: CartItem[];
  orders: Order[];
  activeOrder: Order | null;
  bulkRequirements: BulkRequirement[];
  notifications: AppNotification[];
  incomingSellerOrder: Order | null;
  setIncomingSellerOrder: (order: Order | null) => void;
  isFirebaseConnected: boolean;
  
  // Auth & Navigation Actions
  completeLanguageSelect: (lang: Language) => void;
  loginWithPhone: (phone: string, role: UserRole, buyerType?: BuyerType, name?: string) => void;
  logout: () => void;
  switchDemoUser: (userId: string) => void;
  toggleSellerOnline: () => void;
  
  // Grocery Cart & Ordering
  addToCart: (product: ProductItem, quantityKg: number) => void;
  updateCartQty: (productId: string, quantityKg: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  placeGroceryOrder: (deliveryLoc: LocationCoordinates) => Order;
  cancelOrder: (orderId: string) => void;
  
  // Seller Order Handling (Rapido-style broadcast & acceptance)
  sellerAcceptOrder: (orderId: string) => void;
  sellerRejectOrder: (orderId: string) => void;
  advanceOrderStatus: (orderId: string, nextStatus: OrderStatus) => void;
  
  // Bulk System
  createBulkRequirement: (data: {
    productName: string;
    quantityKg: number;
    expectedPricePerKg?: number;
    deliveryLocation: LocationCoordinates;
    requiredDate: string;
    additionalRequirements?: string;
  }) => void;
  sellerRespondToBulk: (
    requirementId: string,
    offeredPricePerKg: number,
    availableQuantityKg: number,
    notes?: string
  ) => void;
  buyerAcceptBulkDeal: (requirementId: string, responseId: string) => void;
  
  // Product Management
  addProduct: (product: Omit<ProductItem, 'id' | 'sellerId' | 'sellerName' | 'sellerPhone' | 'sellerLocation' | 'sellerRating'>) => void;
  
  // Demo Controls
  resetDemoData: () => void;
  triggerMockOrderBroadcast: () => void;
}

const INITIAL_USERS: UserProfile[] = [
  {
    id: 'seller-1',
    name: 'Selvakumar (செல்வகுமார்)',
    phoneNumber: '98421 55678',
    role: 'seller',
    farmName: 'Selvam Organic Farms',
    location: {
      lat: 10.9984,
      lng: 76.9620,
      address: 'Sulur West, Near River Basin',
      city: 'Coimbatore',
      district: 'Coimbatore',
      state: 'Tamil Nadu'
    },
    language: 'ta',
    rating: 4.9,
    totalDeals: 128,
    isOnline: true
  },
  {
    id: 'seller-2',
    name: 'Murugesan (முருகேசன்)',
    phoneNumber: '97502 33412',
    role: 'seller',
    farmName: 'Murugan Coconut & Spices Estate',
    location: {
      lat: 10.9850,
      lng: 76.9740,
      address: 'Kinathukadavu Main Road',
      city: 'Coimbatore',
      district: 'Coimbatore',
      state: 'Tamil Nadu'
    },
    language: 'ta',
    rating: 4.8,
    totalDeals: 94,
    isOnline: true
  },
  {
    id: 'buyer-1',
    name: 'Lakshmi Priya (லட்சுமி பிரியா)',
    phoneNumber: '94432 11987',
    role: 'buyer',
    buyerType: 'grocery',
    location: {
      lat: 11.0168,
      lng: 76.9558,
      address: 'Gandhipuram 4th Cross Road',
      city: 'Coimbatore',
      district: 'Coimbatore',
      state: 'Tamil Nadu'
    },
    language: 'en',
    rating: 5.0,
    totalDeals: 18
  },
  {
    id: 'buyer-2',
    name: 'Annapoorna Hotel (அன்னபூர்ணா உணவகம்)',
    phoneNumber: '98940 88765',
    role: 'buyer',
    buyerType: 'bulk',
    businessName: 'Sree Annapoorna Sree Gowrishankar Group',
    location: {
      lat: 11.0065,
      lng: 76.9530,
      address: 'East Arokiasamy Road, RS Puram',
      city: 'Coimbatore',
      district: 'Coimbatore',
      state: 'Tamil Nadu'
    },
    language: 'en',
    rating: 4.9,
    totalDeals: 42
  }
];

const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    name: {
      en: 'Paddy / Raw Rice (Ponni)',
      ta: 'பொன்னி நெல் / அரிசி',
      hi: 'पोन्नी धान / चावल'
    },
    category: 'grain',
    pricePerKg: 38,
    minQuantityKg: 5,
    availableStockKg: 2500,
    sellerId: 'seller-1',
    sellerName: 'Selvakumar',
    sellerPhone: '98421 55678',
    sellerLocation: INITIAL_USERS[0].location,
    sellerRating: 4.9,
    unit: 'kg',
    imageEmoji: '🌾',
    freshness: 'fresh_harvest',
    description: 'Freshly harvested Ponni paddy, sun-dried naturally, low moisture, 100% pesticide free.'
  },
  {
    id: 'prod-2',
    name: {
      en: 'Country Tomatoes (நாட்டு தக்காளி)',
      ta: 'நாட்டு தக்காளி',
      hi: 'देसी टमाटर'
    },
    category: 'vegetable',
    pricePerKg: 28,
    minQuantityKg: 1,
    availableStockKg: 350,
    sellerId: 'seller-1',
    sellerName: 'Selvakumar',
    sellerPhone: '98421 55678',
    sellerLocation: INITIAL_USERS[0].location,
    sellerRating: 4.9,
    unit: 'kg',
    imageEmoji: '🍅',
    freshness: 'fresh_harvest',
    description: 'Juicy, naturally ripened country tomatoes harvested this morning.'
  },
  {
    id: 'prod-3',
    name: {
      en: 'Fresh Farm Tender Coconut',
      ta: 'பண்ணை இளநீர்',
      hi: 'ताज़ा नारियल पानी'
    },
    category: 'fruit',
    pricePerKg: 35,
    minQuantityKg: 2,
    availableStockKg: 600,
    sellerId: 'seller-2',
    sellerName: 'Murugesan',
    sellerPhone: '97502 33412',
    sellerLocation: INITIAL_USERS[1].location,
    sellerRating: 4.8,
    unit: 'piece',
    imageEmoji: '🥥',
    freshness: 'organic',
    description: 'Sweet Pollachi tender coconuts with thick creamy malai and sweet water.'
  },
  {
    id: 'prod-4',
    name: {
      en: 'Small Sambar Onion (சின்ன வெங்காயம்)',
      ta: 'சின்ன வெங்காயம் (சாம்பார்)',
      hi: 'छोटा प्याज (सांभर)'
    },
    category: 'vegetable',
    pricePerKg: 55,
    minQuantityKg: 1,
    availableStockKg: 800,
    sellerId: 'seller-1',
    sellerName: 'Selvakumar',
    sellerPhone: '98421 55678',
    sellerLocation: INITIAL_USERS[0].location,
    sellerRating: 4.9,
    unit: 'kg',
    imageEmoji: '🧅',
    freshness: 'fresh_harvest',
    description: 'High pungency small shallots, ideal for authentic sambar and rasam.'
  },
  {
    id: 'prod-5',
    name: {
      en: 'Organic Turmeric Fingers (மஞ்சள்)',
      ta: 'இயற்கை விரலி மஞ்சள்',
      hi: 'जैविक हल्दी'
    },
    category: 'spice',
    pricePerKg: 120,
    minQuantityKg: 1,
    availableStockKg: 450,
    sellerId: 'seller-2',
    sellerName: 'Murugesan',
    sellerPhone: '97502 33412',
    sellerLocation: INITIAL_USERS[1].location,
    sellerRating: 4.8,
    unit: 'kg',
    imageEmoji: '🌿',
    freshness: 'organic',
    description: 'High curcumin Erode turmeric, pure fragrance with zero artificial colors.'
  },
  {
    id: 'prod-6',
    name: {
      en: 'G9 Grand Naine Bananas (வாழைப்பழம்)',
      ta: 'நேந்திரன் / ஜி9 வாழைப்பழம்',
      hi: 'ताज़ा केला'
    },
    category: 'fruit',
    pricePerKg: 32,
    minQuantityKg: 2,
    availableStockKg: 900,
    sellerId: 'seller-2',
    sellerName: 'Murugesan',
    sellerPhone: '97502 33412',
    sellerLocation: INITIAL_USERS[1].location,
    sellerRating: 4.8,
    unit: 'kg',
    imageEmoji: '🍌',
    freshness: 'organic',
    description: 'Naturally tree-ripened banana bunch, rich in potassium and nutrients.'
  }
];

const INITIAL_BULK_REQ: BulkRequirement[] = [
  {
    id: 'bulk-req-1',
    buyerId: 'buyer-2',
    buyerName: 'Annapoorna Hotel',
    buyerBusinessName: 'Sree Annapoorna Group',
    buyerPhone: '98940 88765',
    productName: 'Ponni Raw Rice (Grade A)',
    quantityKg: 800,
    expectedPricePerKg: 35,
    deliveryLocation: INITIAL_USERS[3].location,
    requiredDate: 'Tomorrow Morning (6 AM)',
    additionalRequirements: 'Moisture < 12%, 50kg bag packing, clean sorted grains for hotel kitchen.',
    status: 'SELLER_RESPONDED',
    createdAt: Date.now() - 3600000 * 4,
    responses: [
      {
        id: 'resp-1',
        requirementId: 'bulk-req-1',
        sellerId: 'seller-1',
        sellerName: 'Selvakumar',
        sellerPhone: '98421 55678',
        sellerFarmName: 'Selvam Organic Farms',
        sellerRating: 4.9,
        sellerLocation: INITIAL_USERS[0].location,
        distanceKm: 4.2,
        availableQuantityKg: 800,
        offeredPricePerKg: 36,
        notes: 'Ready stock in godown. Can deliver via mini truck by 6:30 AM tomorrow.',
        status: 'PENDING',
        respondedAt: Date.now() - 3600000 * 2
      }
    ]
  }
];

const AppContext = createContext<AppContextType | null>(null);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('fc_language');
    return (saved as Language) || 'ta';
  });

  const [isOnboarded, setIsOnboarded] = useState<boolean>(() => {
    return localStorage.getItem('fc_onboarded') === 'true';
  });

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('fc_current_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return null;
      }
    }
    return INITIAL_USERS[0]; // Default to Selvakumar Farmer
  });

  const [allUsers, setAllUsers] = useState<UserProfile[]>(INITIAL_USERS);
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [bulkRequirements, setBulkRequirements] = useState<BulkRequirement[]>(INITIAL_BULK_REQ);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [activeTab, setActiveTab] = useState<string>('home');
  const [incomingSellerOrder, setIncomingSellerOrder] = useState<Order | null>(null);
  const [isFirebaseConnected, setIsFirebaseConnected] = useState<boolean>(true);

  // Initialize Firestore listeners and database seeding
  useEffect(() => {
    // 1. Seed cloud database if not already populated
    firestoreService.seedDatabaseIfEmpty(INITIAL_USERS, INITIAL_PRODUCTS, INITIAL_BULK_REQ)
      .then(() => setIsFirebaseConnected(true))
      .catch(() => setIsFirebaseConnected(false));

    // 2. Real-time Users subscription
    const unsubUsers = firestoreService.subscribeUsers((firestoreUsers) => {
      if (firestoreUsers && firestoreUsers.length > 0) {
        setAllUsers(firestoreUsers);
        // Sync currentUser if updated in cloud
        setCurrentUser((prev) => {
          if (!prev) return null;
          const matched = firestoreUsers.find((u) => u.id === prev.id);
          return matched || prev;
        });
      }
    });

    // 3. Real-time Products subscription
    const unsubProducts = firestoreService.subscribeProducts((firestoreProducts) => {
      if (firestoreProducts && firestoreProducts.length > 0) {
        setProducts(firestoreProducts);
      }
    });

    // 4. Real-time Orders subscription
    const unsubOrders = firestoreService.subscribeOrders((firestoreOrders) => {
      if (firestoreOrders) {
        setOrders(firestoreOrders);
        // Keep activeOrder up to date
        setActiveOrder((prev) => {
          if (!prev) return null;
          const updated = firestoreOrders.find((o) => o.id === prev.id);
          return updated || prev;
        });
      }
    });

    // 5. Real-time Bulk Requirements subscription
    const unsubBulk = firestoreService.subscribeBulkRequirements((firestoreBulk) => {
      if (firestoreBulk && firestoreBulk.length > 0) {
        setBulkRequirements(firestoreBulk);
      }
    });

    // 6. Real-time Notifications subscription
    const unsubNotifs = firestoreService.subscribeNotifications(currentUser?.id || '', (notifs) => {
      if (notifs) {
        setNotifications(notifs);
      }
    });

    return () => {
      unsubUsers();
      unsubProducts();
      unsubOrders();
      unsubBulk();
      unsubNotifs();
    };
  }, [currentUser?.id]);

  // Sync to local storage
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('fc_language', lang);
  };

  const completeLanguageSelect = (lang: Language) => {
    setLanguage(lang);
    setIsOnboarded(true);
    localStorage.setItem('fc_onboarded', 'true');
  };

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('fc_current_user', JSON.stringify(currentUser));
    }
  }, [currentUser]);

  // Login implementation
  const loginWithPhone = (phone: string, role: UserRole, buyerType?: BuyerType, name?: string) => {
    // Check if user already exists
    let existing = allUsers.find(u => u.phoneNumber.replace(/\s+/g, '') === phone.replace(/\s+/g, ''));
    if (!existing) {
      existing = {
        id: `user-${Date.now()}`,
        name: name || (role === 'seller' ? 'Farmer ' + phone.slice(-4) : 'Buyer ' + phone.slice(-4)),
        phoneNumber: phone,
        role,
        buyerType: role === 'buyer' ? (buyerType || 'grocery') : undefined,
        location: {
          lat: 11.0168,
          lng: 76.9558,
          address: 'Main Town Center',
          city: 'Coimbatore',
          district: 'Coimbatore',
          state: 'Tamil Nadu'
        },
        language,
        rating: 5.0,
        totalDeals: 0,
        isOnline: true
      };
      setAllUsers(prev => [...prev, existing!]);
    } else {
      // update role if selected
      existing = {
        ...existing,
        role,
        buyerType: role === 'buyer' ? (buyerType || existing.buyerType || 'grocery') : undefined
      };
    }

    setCurrentUser(existing);
    setIsOnboarded(true);
    localStorage.setItem('fc_onboarded', 'true');
    setActiveTab('home');
    soundEffects.playSuccess();

    // Persist to Cloud Firestore
    firestoreService.saveUser(existing);
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('fc_current_user');
  };

  const switchDemoUser = (userId: string) => {
    const user = allUsers.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
      setActiveTab('home');
      soundEffects.playSuccess();
    }
  };

  const toggleSellerOnline = () => {
    if (!currentUser || currentUser.role !== 'seller') return;
    const updated = { ...currentUser, isOnline: !currentUser.isOnline };
    setCurrentUser(updated);
    setAllUsers(prev => prev.map(u => u.id === updated.id ? updated : u));
    // Persist online toggle to Firestore
    firestoreService.saveUser(updated);
  };

  // Cart operations
  const addToCart = (product: ProductItem, quantityKg: number) => {
    setCart(prev => {
      const idx = prev.findIndex(item => item.product.id === product.id);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].quantityKg += quantityKg;
        return updated;
      }
      return [...prev, { product, quantityKg }];
    });
    soundEffects.playSuccess();
  };

  const updateCartQty = (productId: string, quantityKg: number) => {
    if (quantityKg <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => prev.map(item => item.product.id === productId ? { ...item, quantityKg } : item));
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Grocery Order Creation & Rapido broadcast
  const placeGroceryOrder = (deliveryLoc: LocationCoordinates): Order => {
    const totalAmount = cart.reduce((sum, item) => sum + (item.product.pricePerKg * item.quantityKg), 0);
    const orderItems = cart.map(item => ({
      productId: item.product.id,
      productName: item.product.name[language] || item.product.name.en,
      quantityKg: item.quantityKg,
      pricePerKg: item.product.pricePerKg,
      totalPrice: item.product.pricePerKg * item.quantityKg,
      unit: item.product.unit,
      imageEmoji: item.product.imageEmoji
    }));

    // Find candidate sellers nearby
    const sellerIds = Array.from(new Set(cart.map(item => item.product.sellerId))) as string[];
    const targetSeller = allUsers.find(u => u.id === sellerIds[0]) || allUsers[0];

    // Generate random 4-digit PIN for verification
    const deliveryOtp = Math.floor(1000 + Math.random() * 9000).toString();

    const newOrder: Order = {
      id: `ord-${Date.now().toString().slice(-6)}`,
      buyerId: currentUser ? currentUser.id : 'buyer-1',
      buyerName: currentUser ? currentUser.name : 'Lakshmi Priya',
      buyerPhone: currentUser ? currentUser.phoneNumber : '94432 11987',
      buyerLocation: deliveryLoc,
      items: orderItems,
      totalAmount,
      status: 'SELLERS_NOTIFIED',
      createdAt: Date.now(),
      searchRadiusKm: 5,
      notifiedSellerIds: sellerIds.length > 0 ? sellerIds : ['seller-1', 'seller-2'],
      rejectedSellerIds: [],
      estimatedDeliveryMinutes: 28,
      distanceKm: 3.4,
      deliveryOtp,
      sellerLocation: targetSeller.location,
      currentSellerLocation: { ...targetSeller.location }
    };

    setOrders(prev => [newOrder, ...prev]);
    setActiveOrder(newOrder);
    clearCart();

    // Trigger incoming notification for seller & sound alert
    setIncomingSellerOrder(newOrder);
    soundEffects.playOrderAlert();

    // Add in-app notification
    const notification: AppNotification = {
      id: `notif-${Date.now()}`,
      userId: targetSeller.id,
      title: 'New Order Request!',
      message: `New order for ${orderItems[0]?.productName} (${orderItems[0]?.quantityKg} kg)`,
      type: 'order',
      timestamp: Date.now(),
      read: false,
      orderId: newOrder.id
    };
    setNotifications(prev => [notification, ...prev]);

    // Persist new order & notification to Firestore
    firestoreService.saveOrder(newOrder);
    firestoreService.saveNotification(notification);

    return newOrder;
  };

  const cancelOrder = (orderId: string) => {
    const targetOrder = orders.find(o => o.id === orderId);
    if (targetOrder) {
      const updated = { ...targetOrder, status: 'REJECTED' as OrderStatus };
      firestoreService.saveOrder(updated);
    }
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'REJECTED' } : o));
    if (activeOrder?.id === orderId) {
      setActiveOrder(null);
    }
  };

  // Seller accepts order
  const sellerAcceptOrder = (orderId: string) => {
    const seller = currentUser?.role === 'seller' ? currentUser : allUsers[0];
    
    let updatedOrderObj: Order | null = null;
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const updated: Order = {
          ...o,
          status: 'SELLER_ACCEPTED',
          assignedSellerId: seller.id,
          assignedSellerName: seller.name,
          assignedSellerPhone: seller.phoneNumber,
          sellerLocation: seller.location,
          currentSellerLocation: { ...seller.location }
        };
        updatedOrderObj = updated;
        return updated;
      }
      return o;
    }));

    if (updatedOrderObj) {
      firestoreService.saveOrder(updatedOrderObj);
    }

    if (activeOrder?.id === orderId) {
      setActiveOrder(prev => prev ? {
        ...prev,
        status: 'SELLER_ACCEPTED',
        assignedSellerId: seller.id,
        assignedSellerName: seller.name,
        assignedSellerPhone: seller.phoneNumber,
        sellerLocation: seller.location,
        currentSellerLocation: { ...seller.location }
      } : null);
    }

    setIncomingSellerOrder(null);
    soundEffects.playSuccess();
  };

  const sellerRejectOrder = (orderId: string) => {
    let updatedOrderObj: Order | null = null;
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const rejected = [...o.rejectedSellerIds, currentUser?.id || ''];
        const updated: Order = {
          ...o,
          rejectedSellerIds: rejected,
          searchRadiusKm: o.searchRadiusKm < 25 ? o.searchRadiusKm + 5 : o.searchRadiusKm
        };
        updatedOrderObj = updated;
        return updated;
      }
      return o;
    }));

    if (updatedOrderObj) {
      firestoreService.saveOrder(updatedOrderObj);
    }

    setIncomingSellerOrder(null);
  };

  const advanceOrderStatus = (orderId: string, nextStatus: OrderStatus) => {
    let updatedOrderObj: Order | null = null;
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        const updated = { ...o, status: nextStatus };
        updatedOrderObj = updated;
        return updated;
      }
      return o;
    }));

    if (updatedOrderObj) {
      firestoreService.saveOrder(updatedOrderObj);
    }

    if (activeOrder?.id === orderId) {
      setActiveOrder(prev => prev ? { ...prev, status: nextStatus } : null);
    }

    if (nextStatus === 'DELIVERED') {
      soundEffects.playSuccess();
    }
  };

  // Bulk Requirement creation
  const createBulkRequirement = (data: {
    productName: string;
    quantityKg: number;
    expectedPricePerKg?: number;
    deliveryLocation: LocationCoordinates;
    requiredDate: string;
    additionalRequirements?: string;
  }) => {
    const buyer = currentUser || allUsers[3];
    const newReq: BulkRequirement = {
      id: `bulk-${Date.now().toString().slice(-6)}`,
      buyerId: buyer.id,
      buyerName: buyer.name,
      buyerBusinessName: buyer.businessName || buyer.name,
      buyerPhone: buyer.phoneNumber,
      productName: data.productName,
      quantityKg: data.quantityKg,
      expectedPricePerKg: data.expectedPricePerKg,
      deliveryLocation: data.deliveryLocation,
      requiredDate: data.requiredDate,
      additionalRequirements: data.additionalRequirements,
      status: 'OPEN',
      createdAt: Date.now(),
      responses: []
    };

    setBulkRequirements(prev => [newReq, ...prev]);
    soundEffects.playOrderAlert();

    // Persist new requirement to Firestore
    firestoreService.saveBulkRequirement(newReq);

    // Auto simulate farmer response after 3 seconds for smooth testing
    setTimeout(() => {
      const mockResponse: SellerResponse = {
        id: `resp-${Date.now()}`,
        requirementId: newReq.id,
        sellerId: 'seller-1',
        sellerName: 'Selvakumar',
        sellerPhone: '98421 55678',
        sellerFarmName: 'Selvam Organic Farms',
        sellerRating: 4.9,
        sellerLocation: INITIAL_USERS[0].location,
        distanceKm: 3.8,
        availableQuantityKg: data.quantityKg,
        offeredPricePerKg: data.expectedPricePerKg || 32,
        notes: 'Harvested fresh this week. Ready for supply with 50kg bag packing.',
        status: 'PENDING',
        respondedAt: Date.now()
      };

      setBulkRequirements(curr => curr.map(r => {
        if (r.id === newReq.id) {
          const updated: BulkRequirement = {
            ...r,
            status: 'SELLER_RESPONDED',
            responses: [...r.responses, mockResponse]
          };
          firestoreService.saveBulkRequirement(updated);
          return updated;
        }
        return r;
      }));
      soundEffects.playSuccess();
    }, 2500);
  };

  const sellerRespondToBulk = (
    requirementId: string,
    offeredPricePerKg: number,
    availableQuantityKg: number,
    notes?: string
  ) => {
    const seller = currentUser?.role === 'seller' ? currentUser : allUsers[0];
    const response: SellerResponse = {
      id: `resp-${Date.now()}`,
      requirementId,
      sellerId: seller.id,
      sellerName: seller.name,
      sellerPhone: seller.phoneNumber,
      sellerFarmName: seller.farmName,
      sellerRating: seller.rating || 4.8,
      sellerLocation: seller.location,
      distanceKm: 4.1,
      availableQuantityKg,
      offeredPricePerKg,
      notes: notes || 'Fresh quality harvest ready to dispatch.',
      status: 'PENDING',
      respondedAt: Date.now()
    };

    setBulkRequirements(prev => prev.map(r => {
      if (r.id === requirementId) {
        const updated: BulkRequirement = {
          ...r,
          status: 'SELLER_RESPONDED',
          responses: [...r.responses.filter(res => res.sellerId !== seller.id), response]
        };
        firestoreService.saveBulkRequirement(updated);
        return updated;
      }
      return r;
    }));
    soundEffects.playSuccess();
  };

  // Buyer accepts bulk deal -> reveals phone number securely
  const buyerAcceptBulkDeal = (requirementId: string, responseId: string) => {
    setBulkRequirements(prev => prev.map(r => {
      if (r.id === requirementId) {
        const acceptedResp = r.responses.find(resp => resp.id === responseId);
        const updatedResponses: SellerResponse[] = r.responses.map(resp => ({
          ...resp,
          status: resp.id === responseId ? 'ACCEPTED_BY_BUYER' : 'REJECTED_BY_BUYER'
        }));

        const updated: BulkRequirement = {
          ...r,
          status: 'DEAL_ACCEPTED',
          acceptedSellerId: acceptedResp ? acceptedResp.sellerId : undefined,
          responses: updatedResponses
        };
        firestoreService.saveBulkRequirement(updated);
        return updated;
      }
      return r;
    }));
    soundEffects.playSuccess();
  };

  const addProduct = (productData: Omit<ProductItem, 'id' | 'sellerId' | 'sellerName' | 'sellerPhone' | 'sellerLocation' | 'sellerRating'>) => {
    const seller = currentUser?.role === 'seller' ? currentUser : allUsers[0];
    const newProduct: ProductItem = {
      ...productData,
      id: `prod-${Date.now()}`,
      sellerId: seller.id,
      sellerName: seller.name,
      sellerPhone: seller.phoneNumber,
      sellerLocation: seller.location,
      sellerRating: seller.rating || 4.9
    };
    setProducts(prev => [newProduct, ...prev]);
    firestoreService.saveProduct(newProduct);
    soundEffects.playSuccess();
  };

  const resetDemoData = () => {
    setAllUsers(INITIAL_USERS);
    setProducts(INITIAL_PRODUCTS);
    setBulkRequirements(INITIAL_BULK_REQ);
    setOrders([]);
    setActiveOrder(null);
    setCart([]);
    setIncomingSellerOrder(null);
    setCurrentUser(INITIAL_USERS[0]);
    firestoreService.seedDatabaseIfEmpty(INITIAL_USERS, INITIAL_PRODUCTS, INITIAL_BULK_REQ);
    soundEffects.playSuccess();
  };

  const triggerMockOrderBroadcast = useCallback(() => {
    const mockOrder: Order = {
      id: `ord-rapido-${Math.floor(100 + Math.random() * 900)}`,
      buyerId: 'buyer-1',
      buyerName: 'Lakshmi Priya',
      buyerPhone: '94432 11987',
      buyerLocation: {
        lat: 11.0168,
        lng: 76.9558,
        address: 'Gandhipuram 4th Cross',
        city: 'Coimbatore'
      },
      items: [
        {
          productId: 'prod-1',
          productName: 'Ponni Paddy / Rice (பொன்னி நெல்)',
          quantityKg: 25,
          pricePerKg: 38,
          totalPrice: 950,
          unit: 'kg',
          imageEmoji: '🌾'
        }
      ],
      totalAmount: 950,
      status: 'SELLERS_NOTIFIED',
      createdAt: Date.now(),
      searchRadiusKm: 5,
      notifiedSellerIds: ['seller-1', 'seller-2'],
      rejectedSellerIds: [],
      estimatedDeliveryMinutes: 30,
      distanceKm: 3.8,
      deliveryOtp: '4829',
      sellerLocation: INITIAL_USERS[0].location,
      currentSellerLocation: { ...INITIAL_USERS[0].location }
    };

    setOrders(prev => [mockOrder, ...prev]);
    setIncomingSellerOrder(mockOrder);
    soundEffects.playOrderAlert();
  }, []);

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        currentUser,
        allUsers,
        isAuthenticated: !!currentUser,
        isOnboarded,
        activeTab,
        setActiveTab,
        products,
        cart,
        orders,
        activeOrder,
        bulkRequirements,
        notifications,
        incomingSellerOrder,
        setIncomingSellerOrder,
        isFirebaseConnected,
        completeLanguageSelect,
        loginWithPhone,
        logout,
        switchDemoUser,
        toggleSellerOnline,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        placeGroceryOrder,
        cancelOrder,
        sellerAcceptOrder,
        sellerRejectOrder,
        advanceOrderStatus,
        createBulkRequirement,
        sellerRespondToBulk,
        buyerAcceptBulkDeal,
        addProduct,
        resetDemoData,
        triggerMockOrderBroadcast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
