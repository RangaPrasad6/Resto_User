export type NavigationTab = 'home' | 'saved' | 'cart' | 'offers' | 'profile';

export type DeviceViewMode = 'mobile' | 'fullscreen';

export type ThemeMode = 'light' | 'dark';

export interface FoodSVGProps {
  name: string;
  className?: string;
}

export interface Dish {
  id: string;
  name: string;
  price: number;
  calories: number;
  prepTime: string;
  svg: string;
  category: string;
  bgColor: string;
  darkBgColor?: string;
  rating: number;
  description: string;
  options?: string[];
}

export interface Category {
  id: string;
  name: string;
  svg: string;
  count: number;
}

export interface OrderAgainItem {
  id: string;
  dishId: string;
  name: string;
  timeAgo: string;
  price: number;
  svg: string;
  calories: number;
}

export interface DealItem {
  id: string;
  tag: string;
  highlight: string;
  code: string;
  description: string;
  bannerBg: string;
  dishSvg: string;
}

export interface Restaurant {
  id: string;
  name: string;
  badge: string;
  badgeColor: string;
  darkBadgeColor?: string;
  rating: number;
  cuisines: string;
  deliveryTime: string;
  distance: string;
  svg: string;
  bgColor: string;
  darkBgColor?: string;
}

export interface FastDeliveryItem {
  id: string;
  dishId: string;
  name: string;
  fullName?: string;
  price: number;
  svg: string;
  calories: number;
  time: string;
  bgColor: string;
  darkBgColor?: string;
}

export interface CartItem {
  id: string;
  dishId: string;
  name: string;
  price: number;
  quantity: number;
  svg: string;
  options?: string[];
}

export interface DeliveryAddress {
  id: string;
  label: string;
  full: string;
  city: string;
  icon: string;
  default?: boolean;
}

export interface Coupon {
  code: string;
  discountPercent?: number;
  freeShipping?: boolean;
}

export interface ActiveOrder {
  orderId: string;
  items: CartItem[];
  totals: {
    subtotal: number;
    discount: number;
    deliveryFee: number;
    tax: number;
    tip: number;
    total: number;
  };
  step: number; // 1: Confirmed, 2: Kitchen, 3: Courier On Way, 4: Delivered
  stepLabel: string;
  etaMinutes: number;
  courier: {
    name: string;
    rating: number;
    vehicle: string;
    phone: string;
  };
}

export interface ToastItem {
  id: string;
  message: string;
  icon?: string;
}

export type SeatingZone = 'Indoor Dining' | 'Window View' | 'Outdoor Patio' | 'VIP Lounge';

export type BookingStatus = 'confirmed' | 'cancelled';

export type TableArea = 'AC Hall' | 'Outdoor';

export type TableShape = 'round' | 'square' | 'wide';

export type TableStatus = 'vacant' | 'reserved' | 'occupied' | 'selected' | 'too_small';

export interface RestaurantTable {
  id: string;
  restaurant_id: string;
  area: TableArea;
  name: string;
  seats: number;
  x: number;
  y: number;
  shape: TableShape;
}

export interface TableBooking {
  id: string;
  bookingCode: string;
  table_id: string;
  tableName: string;
  area: TableArea;
  user_id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantSvg: string;
  date: string;
  slot_start: string;
  slot_end: string;
  timeSlot: string;
  guests: number;
  seatingZone: SeatingZone;
  occasion?: string;
  specialRequests?: string;
  guestName: string;
  guestPhone: string;
  status: BookingStatus;
  createdAt: string;
}

export interface DineoutRestaurant extends Restaurant {
  discountPercent: number;
  offerText: string;
  costForTwo: number;
  locality: string;
  amenities: string[];
  image: string;
  gallery: string[];
  address: string;
  openHours: string;
  phone: string;
  reviewCount: number;
  description: string;
  signatureDishes: string[];
}

export interface DineoutPayment {
  id: string;
  receiptCode: string;
  restaurantId: string;
  restaurantName: string;
  billAmount: number;
  discountAmount: number;
  finalPaid: number;
  paymentMethod: string;
  paidAt: string;
}
