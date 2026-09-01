export type Language = 'ta' | 'en' | 'hi';

export type UserRole = 'seller' | 'buyer';
export type BuyerType = 'grocery' | 'bulk';

export type OrderStatus =
  | 'ORDER_PLACED'
  | 'SELLERS_NOTIFIED'
  | 'SELLER_ACCEPTED'
  | 'SELLER_ASSIGNED'
  | 'SELLER_TRAVELLING'
  | 'ARRIVING'
  | 'DELIVERED'
  | 'REJECTED'
  | 'EXPIRED';

export interface LocationCoordinates {
  lat: number;
  lng: number;
  address: string;
  city: string;
  district?: string;
  state?: string;
}

export interface UserProfile {
  id: string;
  phoneNumber: string;
  name: string;
  role: UserRole;
  buyerType?: BuyerType;
  location: LocationCoordinates;
  language: Language;
  avatarUrl?: string;
  rating?: number;
  totalDeals?: number;
  farmName?: string;
  businessName?: string;
  isOnline?: boolean;
}

export interface ProductItem {
  id: string;
  name: {
    en: string;
    ta: string;
    hi: string;
  };
  category: 'grain' | 'vegetable' | 'fruit' | 'spice' | 'dairy' | 'other';
  pricePerKg: number;
  minQuantityKg: number;
  availableStockKg: number;
  sellerId: string;
  sellerName: string;
  sellerPhone: string; // Hidden on frontend unless authorized
  sellerLocation: LocationCoordinates;
  sellerRating: number;
  unit: string;
  imageEmoji: string;
  freshness: 'fresh_harvest' | 'organic' | 'standard';
  description?: string;
}

export interface CartItem {
  product: ProductItem;
  quantityKg: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantityKg: number;
  pricePerKg: number;
  totalPrice: number;
  unit: string;
  imageEmoji: string;
}

export interface Order {
  id: string;
  buyerId: string;
  buyerName: string;
  buyerPhone: string; // Hidden until privacy conditions met
  buyerLocation: LocationCoordinates;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: number;
  searchRadiusKm: number; // e.g. 5 -> 10 -> 25
  assignedSellerId?: string;
  assignedSellerName?: string;
  assignedSellerPhone?: string; // Hidden until accepted
  sellerLocation?: LocationCoordinates;
  currentSellerLocation?: LocationCoordinates;
  estimatedDeliveryMinutes: number;
  distanceKm: number;
  deliveryOtp: string; // 4-digit code shown to buyer, given to farmer
  notifiedSellerIds: string[];
  rejectedSellerIds: string[];
}

export interface BulkRequirement {
  id: string;
  buyerId: string;
  buyerName: string;
  buyerBusinessName?: string;
  buyerPhone: string; // HIDDEN until deal accepted
  productName: string;
  quantityKg: number;
  expectedPricePerKg?: number;
  deliveryLocation: LocationCoordinates;
  requiredDate: string;
  additionalRequirements?: string;
  status: 'OPEN' | 'SELLER_RESPONDED' | 'DEAL_ACCEPTED' | 'FULFILLED' | 'CANCELLED';
  createdAt: number;
  responses: SellerResponse[];
  acceptedSellerId?: string;
}

export interface SellerResponse {
  id: string;
  requirementId: string;
  sellerId: string;
  sellerName: string;
  sellerPhone: string; // HIDDEN until deal accepted
  sellerFarmName?: string;
  sellerRating: number;
  sellerLocation: LocationCoordinates;
  distanceKm: number;
  availableQuantityKg: number;
  offeredPricePerKg: number;
  notes?: string;
  status: 'PENDING' | 'ACCEPTED_BY_BUYER' | 'REJECTED_BY_BUYER';
  respondedAt: number;
}

export interface EarningsSummary {
  todayEarnings: number;
  weeklyEarnings: number;
  totalOrdersCompleted: number;
  pendingPayout: number;
  ratingAverage: number;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'order' | 'bulk' | 'deal' | 'status';
  timestamp: number;
  read: boolean;
  orderId?: string;
  requirementId?: string;
}
