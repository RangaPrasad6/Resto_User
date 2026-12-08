import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  NavigationTab,
  DeviceViewMode,
  Dish,
  Category,
  OrderAgainItem,
  DealItem,
  Restaurant,
  FastDeliveryItem,
  CartItem,
  DeliveryAddress,
  Coupon,
  ActiveOrder,
  ToastItem,
  TableBooking,
  DineoutRestaurant,
  DineoutPayment,
  RestaurantTable,
  TableStatus,
} from '../types';
import { sounds } from '../utils/sound';

interface AppContextType {
  currentTab: NavigationTab;
  selectTab: (tab: NavigationTab) => void;
  deviceMode: DeviceViewMode;
  setDeviceMode: (mode: DeviceViewMode) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeCategory: string;
  selectCategory: (catId: string) => void;
  categories: Category[];
  orderAgain: OrderAgainItem[];
  deals: DealItem[];
  restaurants: Restaurant[];
  fastDelivery: FastDeliveryItem[];
  popularDishes: Dish[];
  favorites: string[];
  toggleFavorite: (dishId: string) => void;
  cart: CartItem[];
  addToCart: (dish: Dish, options?: string[]) => void;
  updateCartQty: (itemId: string, delta: number) => void;
  appliedCoupon: Coupon | null;
  applyCoupon: (code: string) => void;
  removeCoupon: () => void;
  driverTip: number;
  setDriverTip: (tip: number) => void;
  selectedAddress: DeliveryAddress;
  savedAddresses: DeliveryAddress[];
  selectAddress: (addr: DeliveryAddress) => void;
  addNewAddress: (label: string, full: string) => void;
  activeOrder: ActiveOrder | null;
  placeOrder: () => void;
  isDishModalOpen: boolean;
  activeModalDish: Dish | null;
  openDishModal: (dish: Dish) => void;
  closeDishModal: () => void;
  isAddressModalOpen: boolean;
  openAddressModal: () => void;
  closeAddressModal: () => void;
  isNotificationsModalOpen: boolean;
  openNotificationsModal: () => void;
  closeNotificationsModal: () => void;
  isTrackingModalOpen: boolean;
  openTrackingModal: () => void;
  closeTrackingModal: () => void;
  tableBookings: TableBooking[];
  restaurantTables: RestaurantTable[];
  occupiedTableIds: string[];
  toggleTableOccupied: (tableId: string) => void;
  getTableStatus: (
    table: RestaurantTable,
    date: string,
    slotStart: string,
    partySize: number,
    selectedTableId?: string | null
  ) => TableStatus;
  isBookingModalOpen: boolean;
  bookingRestaurant: Restaurant | null;
  openBookingModal: (restaurant?: Restaurant) => void;
  closeBookingModal: () => void;
  createTableBooking: (
    booking: Omit<TableBooking, 'id' | 'bookingCode' | 'status' | 'createdAt'>
  ) => TableBooking;
  cancelTableBooking: (bookingId: string) => void;
  activeBookingTicket: TableBooking | null;
  openBookingTicket: (booking: TableBooking) => void;
  closeBookingTicket: () => void;
  dineoutMode: boolean;
  setDineoutMode: (enabled: boolean) => void;
  dineoutRestaurants: DineoutRestaurant[];
  dineoutPayments: DineoutPayment[];
  isPayBillModalOpen: boolean;
  payBillRestaurant: DineoutRestaurant | null;
  openPayBillModal: (restaurant: DineoutRestaurant) => void;
  closePayBillModal: () => void;
  selectedDineoutRestaurant: DineoutRestaurant | null;
  openDineoutDetail: (restaurant: DineoutRestaurant) => void;
  closeDineoutDetail: () => void;
  payDineoutBill: (
    restaurant: DineoutRestaurant,
    billAmount: number,
    paymentMethod: string
  ) => DineoutPayment;
  soundEnabled: boolean;
  toggleSound: () => void;
  toasts: ToastItem[];
  showToast: (message: string, icon?: string) => void;
  totals: {
    subtotal: number;
    discount: number;
    deliveryFee: number;
    tax: number;
    tip: number;
    total: number;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTab, setCurrentTab] = useState<NavigationTab>('home');
  const [deviceMode, setDeviceMode] = useState<DeviceViewMode>('mobile');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Modals state
  const [isDishModalOpen, setIsDishModalOpen] = useState(false);
  const [activeModalDish, setActiveModalDish] = useState<Dish | null>(null);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [isNotificationsModalOpen, setIsNotificationsModalOpen] = useState(false);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [bookingRestaurant, setBookingRestaurant] = useState<Restaurant | null>(null);
  const [activeBookingTicket, setActiveBookingTicket] = useState<TableBooking | null>(null);
  const [dineoutMode, setDineoutMode] = useState<boolean>(false);
  const [isPayBillModalOpen, setIsPayBillModalOpen] = useState<boolean>(false);
  const [payBillRestaurant, setPayBillRestaurant] = useState<DineoutRestaurant | null>(null);
  const [selectedDineoutRestaurant, setSelectedDineoutRestaurant] = useState<DineoutRestaurant | null>(null);

  const [dineoutPayments, setDineoutPayments] = useState<DineoutPayment[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('foodie_dineout_payments');
        if (saved) return JSON.parse(saved);
      } catch {}
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('foodie_dineout_payments', JSON.stringify(dineoutPayments));
    } catch {}
  }, [dineoutPayments]);

  const [tableBookings, setTableBookings] = useState<TableBooking[]>(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('foodie_table_bookings');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].table_id) {
            return parsed;
          }
        }
      } catch {}
    }
    return [
      {
        id: 'bk-seed-1',
        bookingCode: 'TBL-2401',
        table_id: 't-r1-2',
        tableName: 'T2',
        area: 'AC Hall',
        user_id: 'user-demo-2',
        restaurantId: 'rest-1',
        restaurantName: 'Burger Hunt',
        restaurantSvg: 'burger',
        date: todayStr,
        slot_start: '19:30',
        slot_end: '21:00',
        timeSlot: '7:30 PM',
        guests: 4,
        seatingZone: 'Indoor Dining',
        guestName: 'Siti Nurhaliza',
        guestPhone: '+60 19-221 4401',
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'bk-seed-2',
        bookingCode: 'TBL-2402',
        table_id: 't-r1-6',
        tableName: 'O2',
        area: 'Outdoor',
        user_id: 'user-demo-3',
        restaurantId: 'rest-1',
        restaurantName: 'Burger Hunt',
        restaurantSvg: 'burger',
        date: todayStr,
        slot_start: '13:15',
        slot_end: '14:45',
        timeSlot: '1:15 PM',
        guests: 2,
        seatingZone: 'Outdoor Patio',
        guestName: 'Daniel Lim',
        guestPhone: '+60 12-778 9032',
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      },
    ];
  });

  const [occupiedTableIds, setOccupiedTableIds] = useState<string[]>([
    't-r1-4',
    't-r2-3',
    't-r3-4',
    't-r4-3',
  ]);

  useEffect(() => {
    try {
      localStorage.setItem('foodie_table_bookings', JSON.stringify(tableBookings));
    } catch {}
  }, [tableBookings]);

  // Addresses
  const [savedAddresses, setSavedAddresses] = useState<DeliveryAddress[]>([
    { id: 'addr-1', label: 'Home', full: '12 Jalan Ampang, Kuala Lumpur', city: 'Kuala Lumpur', icon: '🏠', default: true },
    { id: 'addr-2', label: 'Office', full: 'Level 38, Petronas Tower 2, KLCC', city: 'Kuala Lumpur', icon: '🏢', default: false },
    { id: 'addr-3', label: 'Gym', full: 'Fitness First, The Gardens Mall, Mid Valley', city: 'Kuala Lumpur', icon: '📍', default: false }
  ]);
  const [selectedAddress, setSelectedAddress] = useState<DeliveryAddress>(savedAddresses[0]);

  // Categories
  const categories: Category[] = [
    { id: 'All', name: 'All', svg: 'burger', count: 12 },
    { id: 'Burger', name: 'Burger', svg: 'burger', count: 4 },
    { id: 'Pizza', name: 'Pizza', svg: 'pizza', count: 3 },
    { id: 'Sushi', name: 'Sushi', svg: 'sushi', count: 4 },
    { id: 'Chicken', name: 'Chicken', svg: 'chicken', count: 3 },
    { id: 'Ramen', name: 'Ramen', svg: 'ramen', count: 2 },
    { id: 'Drinks', name: 'Drinks', svg: 'cola', count: 4 }
  ];

  // Order Again
  const orderAgain: OrderAgainItem[] = [
    { id: 'oa-1', dishId: 'dish-burger-1', name: 'Cheese Burger', timeAgo: 'Yesterday', price: 4.99, svg: 'burger', calories: 520 },
    { id: 'oa-2', dishId: 'dish-ramen-1', name: 'Tonkotsu Ramen', timeAgo: '3 days ago', price: 12.50, svg: 'ramen', calories: 680 },
    { id: 'oa-3', dishId: 'dish-pizza-1', name: 'Pepperoni Feast', timeAgo: '5 days ago', price: 14.90, svg: 'pizza', calories: 720 }
  ];

  // Deals
  const deals: DealItem[] = [
    {
      id: 'deal-1',
      tag: 'YOUR WHOLE ORDER',
      highlight: '30% OFF',
      code: 'FOODIE30',
      description: 'Min order $15. Max discount $10',
      bannerBg: 'from-amber-950 via-zinc-900 to-black',
      dishSvg: 'pizza'
    },
    {
      id: 'deal-2',
      tag: 'DELIVERY FEE',
      highlight: 'FREE',
      code: 'FREESHIP',
      description: 'Zero delivery fee on all orders today',
      bannerBg: 'from-zinc-950 via-emerald-950 to-zinc-900',
      dishSvg: 'rider'
    }
  ];

  // Popular Restaurants
  const restaurants: Restaurant[] = [
    {
      id: 'rest-1',
      name: 'Burger Hunt',
      badge: 'Free delivery',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      darkBadgeColor: 'bg-emerald-950/60 text-emerald-400 border-emerald-800',
      rating: 4.8,
      cuisines: 'Burgers · American',
      deliveryTime: '15-20 min',
      distance: '1.2 km',
      svg: 'burger',
      bgColor: 'bg-[#F4FAF5]',
      darkBgColor: 'bg-emerald-950/20'
    },
    {
      id: 'rest-2',
      name: 'Pizza Italiano',
      badge: '$2.50 delivery',
      badgeColor: 'bg-zinc-100 text-zinc-600 border-zinc-200',
      darkBadgeColor: 'bg-zinc-800 text-zinc-300 border-zinc-700',
      rating: 4.7,
      cuisines: 'Pizza · Italian',
      deliveryTime: '20-30 min',
      distance: '2.4 km',
      svg: 'pizza',
      bgColor: 'bg-[#FFF9F2]',
      darkBgColor: 'bg-amber-950/20'
    },
    {
      id: 'rest-3',
      name: 'Sakura Tokyo Bistro',
      badge: 'Free delivery',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      darkBadgeColor: 'bg-emerald-950/60 text-emerald-400 border-emerald-800',
      rating: 4.9,
      cuisines: 'Sushi · Japanese',
      deliveryTime: '20-25 min',
      distance: '1.8 km',
      svg: 'sushi',
      bgColor: 'bg-[#F2F8FD]',
      darkBgColor: 'bg-blue-950/20'
    }
  ];

  // Fast Delivery
  const fastDelivery: FastDeliveryItem[] = [
    {
      id: 'fast-1',
      dishId: 'dish-drink-1',
      name: 'Classic Cola',
      fullName: 'Classic Cola',
      price: 1.90,
      svg: 'cola',
      calories: 140,
      time: '10 min',
      bgColor: 'bg-[#FAF5F5]',
      darkBgColor: 'bg-rose-950/20'
    },
    {
      id: 'fast-2',
      dishId: 'dish-drink-2',
      name: 'Iced Caramel L...',
      fullName: 'Iced Caramel Latte',
      price: 4.90,
      svg: 'latte',
      calories: 280,
      time: '12 min',
      bgColor: 'bg-[#FAF6EE]',
      darkBgColor: 'bg-amber-950/20'
    },
    {
      id: 'fast-3',
      dishId: 'dish-drink-3',
      name: 'Strawberry Milk...',
      fullName: 'Strawberry Shake',
      price: 3.50,
      svg: 'shake',
      calories: 320,
      time: '12 min',
      bgColor: 'bg-[#FDF2F4]',
      darkBgColor: 'bg-rose-950/20'
    }
  ];

  // Popular Dishes
  const popularDishes: Dish[] = [
    {
      id: 'dish-sushi-1',
      name: 'Sushi Bento Box',
      price: 14.90,
      calories: 610,
      prepTime: '25 min',
      svg: 'bento',
      category: 'Sushi',
      bgColor: 'bg-[#EEF7F4]',
      darkBgColor: 'bg-emerald-950/30',
      rating: 4.9,
      description: 'Traditional bento box featuring premium salmon nigiri, seasoned sushi rice, edamame beans, and tamagoyaki.'
    },
    {
      id: 'dish-maki-2',
      name: 'Salmon Avocado Maki',
      price: 13.90,
      calories: 420,
      prepTime: '20 min',
      svg: 'sushi',
      category: 'Sushi',
      bgColor: 'bg-[#F1F8EE]',
      darkBgColor: 'bg-lime-950/30',
      rating: 4.8,
      description: '8 pieces of fresh Atlantic salmon rolled with ripe Hass avocado, toasted nori, and tobiko orange roe.'
    },
    {
      id: 'dish-tempura-3',
      name: 'Prawn Tempura',
      price: 11.90,
      calories: 380,
      prepTime: '18 min',
      svg: 'tempura',
      category: 'Sushi',
      bgColor: 'bg-[#FFFBEB]',
      darkBgColor: 'bg-amber-950/30',
      rating: 4.7,
      description: 'Crispy jumbo black tiger prawns fried in airy golden Japanese panko batter, served with tentsuyu dipping sauce.'
    },
    {
      id: 'dish-chicken-4',
      name: 'Crispy Fried Chicken',
      price: 8.49,
      calories: 480,
      prepTime: '15 min',
      svg: 'chicken',
      category: 'Chicken',
      bgColor: 'bg-[#FFF7ED]',
      darkBgColor: 'bg-orange-950/30',
      rating: 4.8,
      description: 'Double-dredged buttermilk drumsticks seasoned with 11 secret herbs and spices, fried to golden perfection.'
    },
    {
      id: 'dish-burger-1',
      name: 'Double Cheese Burger',
      price: 9.99,
      calories: 640,
      prepTime: '15 min',
      svg: 'burger',
      category: 'Burger',
      bgColor: 'bg-[#FEFCE8]',
      darkBgColor: 'bg-yellow-950/30',
      rating: 4.9,
      description: 'Two smashed Angus beef patties, double melted Wisconsin cheddar, butter pickles, and signature house sauce.'
    },
    {
      id: 'dish-pizza-1',
      name: 'Woodfire Pepperoni',
      price: 12.90,
      calories: 580,
      prepTime: '20 min',
      svg: 'pizza',
      category: 'Pizza',
      bgColor: 'bg-[#FFF1F2]',
      darkBgColor: 'bg-rose-950/30',
      rating: 4.8,
      description: 'Hand-stretched sourdough base with San Marzano tomatoes, fresh buffalo mozzarella, and spicy beef pepperoni.'
    }
  ];

  // Favorites
  const [favorites, setFavorites] = useState<string[]>(['dish-sushi-1', 'dish-maki-2', 'dish-chicken-4']);

  // Cart
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'cart-1',
      dishId: 'dish-burger-1',
      name: 'Cheese Burger',
      price: 4.99,
      quantity: 1,
      svg: 'burger',
      options: ['Double Cheddar', 'No Pickles']
    }
  ]);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [driverTip, setDriverTip] = useState<number>(2.00);

  // Active Order Live Simulation
  const [activeOrder, setActiveOrder] = useState<ActiveOrder | null>(null);

  // Toast System
  const showToast = (message: string, icon = '✅') => {
    const id = 'toast-' + Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, icon }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 2800);
  };

  const selectTab = (tab: NavigationTab) => {
    sounds.playTap();
    setCurrentTab(tab);
  };

  const selectCategory = (catId: string) => {
    sounds.playTap();
    setActiveCategory(catId);
    showToast(`Filtered by ${catId}`, '🔍');
  };

  const toggleFavorite = (dishId: string) => {
    sounds.playTap();
    setFavorites(prev => {
      if (prev.includes(dishId)) {
        showToast('Removed from favorites', '🤍');
        return prev.filter(id => id !== dishId);
      } else {
        showToast('Saved to favorites!', '❤️');
        return [...prev, dishId];
      }
    });
  };

  const addToCart = (dish: Dish, options: string[] = []) => {
    sounds.playAddToCart();
    setCart(prev => {
      const existing = prev.find(item => item.dishId === dish.id);
      if (existing) {
        return prev.map(item =>
          item.dishId === dish.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [
          ...prev,
          {
            id: 'cart-' + Date.now(),
            dishId: dish.id,
            name: dish.name,
            price: dish.price,
            quantity: 1,
            svg: dish.svg,
            options
          }
        ];
      }
    });
    showToast(`Added ${dish.name} to cart!`, '🛍️');
  };

  const updateCartQty = (itemId: string, delta: number) => {
    sounds.playTap();
    setCart(prev => {
      return prev
        .map(item => {
          if (item.id === itemId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter(item => item.quantity > 0);
    });
  };

  const applyCoupon = (code: string) => {
    if (code === 'FOODIE30') {
      setAppliedCoupon({ code: 'FOODIE30', discountPercent: 30 });
      sounds.playCouponSuccess();
      showToast('FOODIE30 applied! (30% OFF)', '🎉');
    } else if (code === 'FREESHIP') {
      setAppliedCoupon({ code: 'FREESHIP', freeShipping: true });
      sounds.playCouponSuccess();
      showToast('FREESHIP applied! Free Delivery', '🛵');
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    sounds.playTap();
    showToast('Coupon removed', 'ℹ️');
  };

  const selectAddress = (addr: DeliveryAddress) => {
    sounds.playTap();
    setSavedAddresses(prev => prev.map(a => ({ ...a, default: a.id === addr.id })));
    setSelectedAddress(addr);
    setIsAddressModalOpen(false);
    showToast(`Delivery location set to ${addr.label}`, '📍');
  };

  const addNewAddress = (label: string, full: string) => {
    sounds.playTap();
    const newAddr: DeliveryAddress = {
      id: 'addr-' + Date.now(),
      label: label || 'Other',
      full,
      city: 'Kuala Lumpur',
      icon: '📍',
      default: true
    };
    setSavedAddresses(prev => [...prev.map(a => ({ ...a, default: false })), newAddr]);
    setSelectedAddress(newAddr);
    setIsAddressModalOpen(false);
    showToast('New delivery address saved!', '✅');
  };

  const openDishModal = (dish: Dish) => {
    sounds.playTap();
    setActiveModalDish(dish);
    setIsDishModalOpen(true);
  };

  const closeDishModal = () => {
    setIsDishModalOpen(false);
    setActiveModalDish(null);
  };

  const openAddressModal = () => {
    sounds.playTap();
    setIsAddressModalOpen(true);
  };

  const closeAddressModal = () => {
    setIsAddressModalOpen(false);
  };

  const openNotificationsModal = () => {
    sounds.playTap();
    setIsNotificationsModalOpen(true);
  };

  const closeNotificationsModal = () => {
    setIsNotificationsModalOpen(false);
  };

  const openTrackingModal = () => {
    if (!activeOrder) return;
    sounds.playTap();
    setIsTrackingModalOpen(true);
  };

  const closeTrackingModal = () => {
    setIsTrackingModalOpen(false);
  };

  const openBookingModal = (restaurant?: Restaurant) => {
    sounds.playTap();
    setBookingRestaurant(restaurant || restaurants[0]);
    setIsBookingModalOpen(true);
  };

  const closeBookingModal = () => {
    setIsBookingModalOpen(false);
    setBookingRestaurant(null);
  };

  const createTableBooking = (
    data: Omit<TableBooking, 'id' | 'bookingCode' | 'status' | 'createdAt'>
  ): TableBooking => {
    sounds.playOrderCelebration();
    const bookingCode = 'TBL-' + Math.floor(1000 + Math.random() * 9000);
    const newBooking: TableBooking = {
      ...data,
      id: 'bk-' + Date.now(),
      bookingCode,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    setTableBookings(prev => [newBooking, ...prev]);
    setIsBookingModalOpen(false);
    setBookingRestaurant(null);
    setActiveBookingTicket(newBooking);
    showToast(`Table reserved at ${data.restaurantName}! (${bookingCode})`, '🪑');
    return newBooking;
  };

  const cancelTableBooking = (bookingId: string) => {
    sounds.playTap();
    setTableBookings(prev =>
      prev.map(b => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );
    setActiveBookingTicket(prev =>
      prev && prev.id === bookingId ? { ...prev, status: 'cancelled' } : prev
    );
    showToast('Reservation cancelled', 'ℹ️');
  };

  const openBookingTicket = (booking: TableBooking) => {
    sounds.playTap();
    setActiveBookingTicket(booking);
  };

  const closeBookingTicket = () => {
    setActiveBookingTicket(null);
  };

  // Floor Plan Tables per restaurant (AC Hall & Outdoor, with shapes: round=2p, square=4p, wide=6-8p)
  const restaurantTables: RestaurantTable[] = [
    // Burger Hunt (rest-1)
    { id: 't-r1-1', restaurant_id: 'rest-1', area: 'AC Hall', name: 'T1', seats: 2, x: 18, y: 24, shape: 'round' },
    { id: 't-r1-2', restaurant_id: 'rest-1', area: 'AC Hall', name: 'T2', seats: 4, x: 50, y: 24, shape: 'square' },
    { id: 't-r1-3', restaurant_id: 'rest-1', area: 'AC Hall', name: 'T3', seats: 6, x: 80, y: 26, shape: 'wide' },
    { id: 't-r1-4', restaurant_id: 'rest-1', area: 'AC Hall', name: 'T4', seats: 4, x: 22, y: 66, shape: 'square' },
    { id: 't-r1-5', restaurant_id: 'rest-1', area: 'AC Hall', name: 'T5', seats: 8, x: 66, y: 68, shape: 'wide' },
    { id: 't-r1-6', restaurant_id: 'rest-1', area: 'Outdoor', name: 'O1', seats: 2, x: 22, y: 28, shape: 'round' },
    { id: 't-r1-7', restaurant_id: 'rest-1', area: 'Outdoor', name: 'O2', seats: 4, x: 56, y: 28, shape: 'square' },
    { id: 't-r1-8', restaurant_id: 'rest-1', area: 'Outdoor', name: 'O3', seats: 6, x: 45, y: 68, shape: 'wide' },

    // Pizza Italiano (rest-2)
    { id: 't-r2-1', restaurant_id: 'rest-2', area: 'AC Hall', name: 'T1', seats: 2, x: 20, y: 24, shape: 'round' },
    { id: 't-r2-2', restaurant_id: 'rest-2', area: 'AC Hall', name: 'T2', seats: 4, x: 54, y: 24, shape: 'square' },
    { id: 't-r2-3', restaurant_id: 'rest-2', area: 'AC Hall', name: 'T3', seats: 4, x: 24, y: 66, shape: 'square' },
    { id: 't-r2-4', restaurant_id: 'rest-2', area: 'AC Hall', name: 'T4', seats: 8, x: 68, y: 66, shape: 'wide' },
    { id: 't-r2-5', restaurant_id: 'rest-2', area: 'Outdoor', name: 'O1', seats: 2, x: 24, y: 32, shape: 'round' },
    { id: 't-r2-6', restaurant_id: 'rest-2', area: 'Outdoor', name: 'O2', seats: 6, x: 65, y: 50, shape: 'wide' },

    // Sakura Tokyo Bistro (rest-3)
    { id: 't-r3-1', restaurant_id: 'rest-3', area: 'AC Hall', name: 'T1', seats: 2, x: 18, y: 26, shape: 'round' },
    { id: 't-r3-2', restaurant_id: 'rest-3', area: 'AC Hall', name: 'T2', seats: 2, x: 48, y: 26, shape: 'round' },
    { id: 't-r3-3', restaurant_id: 'rest-3', area: 'AC Hall', name: 'T3', seats: 4, x: 78, y: 26, shape: 'square' },
    { id: 't-r3-4', restaurant_id: 'rest-3', area: 'AC Hall', name: 'T4', seats: 6, x: 50, y: 68, shape: 'wide' },
    { id: 't-r3-5', restaurant_id: 'rest-3', area: 'Outdoor', name: 'O1', seats: 4, x: 30, y: 45, shape: 'square' },
    { id: 't-r3-6', restaurant_id: 'rest-3', area: 'Outdoor', name: 'O2', seats: 8, x: 70, y: 50, shape: 'wide' },

    // Spice & Flame Lounge (rest-4)
    { id: 't-r4-1', restaurant_id: 'rest-4', area: 'AC Hall', name: 'T1', seats: 4, x: 24, y: 30, shape: 'square' },
    { id: 't-r4-2', restaurant_id: 'rest-4', area: 'AC Hall', name: 'T2', seats: 6, x: 68, y: 30, shape: 'wide' },
    { id: 't-r4-3', restaurant_id: 'rest-4', area: 'AC Hall', name: 'T3', seats: 2, x: 30, y: 68, shape: 'round' },
    { id: 't-r4-4', restaurant_id: 'rest-4', area: 'Outdoor', name: 'O1', seats: 4, x: 32, y: 45, shape: 'square' },
    { id: 't-r4-5', restaurant_id: 'rest-4', area: 'Outdoor', name: 'O2', seats: 8, x: 70, y: 50, shape: 'wide' },
  ];

  const toggleTableOccupied = (tableId: string) => {
    setOccupiedTableIds(prev =>
      prev.includes(tableId) ? prev.filter(id => id !== tableId) : [...prev, tableId]
    );
  };

  const toMinutes = (hhmm: string): number => {
    const [h, m] = hhmm.split(':').map(Number);
    return (h || 0) * 60 + (m || 0);
  };

  const getTableStatus = (
    table: RestaurantTable,
    date: string,
    slotStart: string,
    partySize: number,
    selectedTableId?: string | null
  ): TableStatus => {
    // 1. Party size check
    if (table.seats < partySize) {
      return 'too_small';
    }

    // 2. Restaurant-side occupied override
    if (occupiedTableIds.includes(table.id)) {
      return 'occupied';
    }

    // 3. 90-minute slot overlap check against confirmed bookings
    const reqStart = toMinutes(slotStart);
    const reqEnd = reqStart + 90;

    const hasOverlap = tableBookings.some(b => {
      if (b.status !== 'confirmed') return false;
      if (b.table_id !== table.id || b.date !== date) return false;
      const bStart = toMinutes(b.slot_start);
      const bEnd = toMinutes(b.slot_end);
      return reqStart < bEnd && bStart < reqEnd;
    });

    if (hasOverlap) {
      return 'reserved';
    }

    // 4. User selection
    if (selectedTableId && table.id === selectedTableId) {
      return 'selected';
    }

    // 5. Vacant
    return 'vacant';
  };

  const dineoutRestaurants: DineoutRestaurant[] = [
    {
      ...restaurants[0],
      discountPercent: 25,
      offerText: 'FLAT 25% OFF BILL',
      costForTwo: 28,
      locality: 'Jalan Ampang',
      amenities: ['Outdoor Patio', 'Craft Sodas', 'Valet Parking', 'Free Wi-Fi'],
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
      ],
      address: '42 Jalan Ampang, City Centre, 50450 Kuala Lumpur',
      openHours: '11:00 AM – 11:30 PM',
      phone: '+60 3-2161 4480',
      reviewCount: 1420,
      description: 'Lively American smash-burger kitchen with sunlit AC booths, an open patio garden, and house-fermented craft sodas.',
      signatureDishes: ['Double Truffle Smash', 'Crispy Buttermilk Wings', 'Salted Caramel Shake'],
    },
    {
      ...restaurants[1],
      discountPercent: 30,
      offerText: 'FLAT 30% OFF BILL',
      costForTwo: 42,
      locality: 'KLCC Promenade',
      amenities: ['Woodfire Oven', 'Candlelight', 'Wine & Dine', 'AC Hall'],
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=900&q=80',
      ],
      address: 'Lot G-18, KLCC Promenade, 50088 Kuala Lumpur',
      openHours: '12:00 PM – 11:00 PM',
      phone: '+60 3-2382 9910',
      reviewCount: 2150,
      description: 'Authentic 72-hour sourdough Neapolitan pizzeria & trattoria featuring an imported brick woodfire oven and warm evening ambiance.',
      signatureDishes: ['Woodfire Pepperoni', 'Burrata Margherita', 'Truffle Mushroom Tagliatelle'],
    },
    {
      ...restaurants[2],
      discountPercent: 20,
      offerText: '20% OFF + FREE DESSERT',
      costForTwo: 55,
      locality: 'Pavilion District',
      amenities: ['Omakase Bar', 'Private Booths', 'Sake Pairing', 'AC Hall'],
      image: 'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?auto=format&fit=crop&w=900&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=900&q=80',
      ],
      address: 'Level 4, Pavilion Elite, Bukit Bintang, 55100 Kuala Lumpur',
      openHours: '11:30 AM – 10:30 PM',
      phone: '+60 3-2148 7721',
      reviewCount: 980,
      description: 'Intimate Japanese dining room with chef-led sushi counter, slow-simmered 18-hour Tonkotsu ramen, and tranquil garden terrace.',
      signatureDishes: ['Salmon Avocado Maki', 'Sushi Bento Box', 'Tonkotsu Chashu Ramen'],
    },
    {
      id: 'rest-4',
      name: 'Spice & Flame Lounge',
      badge: 'VIP Dining',
      badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
      darkBadgeColor: 'bg-purple-950/60 text-purple-300 border-purple-800',
      rating: 4.8,
      cuisines: 'Modern Asian · Grill',
      deliveryTime: 'Dine-in only',
      distance: '1.5 km',
      svg: 'ramen',
      bgColor: 'bg-[#F5F3FF]',
      darkBgColor: 'bg-purple-950/20',
      discountPercent: 35,
      offerText: 'FLAT 35% OFF BILL',
      costForTwo: 48,
      locality: 'Bangsar South',
      amenities: ['Rooftop View', 'Live Acoustic', 'Cocktails', 'Outdoor Patio'],
      image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=900&q=80',
      ],
      address: 'Rooftop Deck, The Sphere, Bangsar South, 59200 Kuala Lumpur',
      openHours: '5:00 PM – 1:00 AM',
      phone: '+60 3-2242 5530',
      reviewCount: 1640,
      description: 'Skyline rooftop grill & lounge serving smoky Asian skewers, craft mocktails, and live acoustic sets under the stars.',
      signatureDishes: ['Charcoal Lamb Skewers', 'Prawn Tempura Platter', 'Smoked Pandan Cooler'],
    },
  ];

  const openDineoutDetail = (restaurant: DineoutRestaurant) => {
    sounds.playTap();
    setSelectedDineoutRestaurant(restaurant);
  };

  const closeDineoutDetail = () => {
    setSelectedDineoutRestaurant(null);
  };

  const openPayBillModal = (restaurant: DineoutRestaurant) => {
    sounds.playTap();
    setPayBillRestaurant(restaurant);
    setIsPayBillModalOpen(true);
  };

  const closePayBillModal = () => {
    setIsPayBillModalOpen(false);
    setPayBillRestaurant(null);
  };

  const payDineoutBill = (
    restaurant: DineoutRestaurant,
    billAmount: number,
    paymentMethod: string
  ): DineoutPayment => {
    sounds.playOrderCelebration();
    const discountAmount = Number(((billAmount * restaurant.discountPercent) / 100).toFixed(2));
    const finalPaid = Number(Math.max(0, billAmount - discountAmount).toFixed(2));
    const payment: DineoutPayment = {
      id: 'pay-' + Date.now(),
      receiptCode: 'DIN-' + Math.floor(1000 + Math.random() * 9000),
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      billAmount,
      discountAmount,
      finalPaid,
      paymentMethod,
      paidAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setDineoutPayments(prev => [payment, ...prev]);
    showToast(`Paid $${finalPaid.toFixed(2)}! Saved $${discountAmount.toFixed(2)}`, '🎉');
    return payment;
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sounds.enabled = next;
    showToast(next ? 'Sound effects enabled' : 'Sound effects muted', next ? '🔊' : '🔇');
  };

  // Calculations
  const calculateTotals = () => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    let discount = 0;
    let deliveryFee = subtotal > 0 ? 2.50 : 0.00;

    if (appliedCoupon) {
      if (appliedCoupon.discountPercent) {
        discount = subtotal * (appliedCoupon.discountPercent / 100);
        if (discount > 10) discount = 10;
      }
      if (appliedCoupon.freeShipping) {
        deliveryFee = 0.00;
      }
    }

    const tax = subtotal * 0.06;
    const tip = subtotal > 0 ? driverTip : 0.00;
    const total = Math.max(0, subtotal - discount + deliveryFee + tax + tip);

    return { subtotal, discount, deliveryFee, tax, tip, total };
  };

  const totals = calculateTotals();

  // Order Placement
  const placeOrder = () => {
    if (cart.length === 0) {
      showToast('Your cart is empty', '🛒');
      return;
    }

    sounds.playOrderCelebration();
    const orderId = 'FD-' + Math.floor(1000 + Math.random() * 9000);

    const newOrder: ActiveOrder = {
      orderId,
      items: [...cart],
      totals,
      step: 1,
      stepLabel: 'Order Confirmed',
      etaMinutes: 18,
      courier: {
        name: 'Ahmad Farhan',
        rating: 4.9,
        vehicle: 'Honda Wave 125X (Plate: WXY 8492)',
        phone: '+60 17-889 2314'
      }
    };

    setActiveOrder(newOrder);
    setCart([]);
    setIsTrackingModalOpen(true);
  };

  // Live Simulation Timer
  useEffect(() => {
    if (!activeOrder || activeOrder.step >= 4) return;

    const timer = setInterval(() => {
      setActiveOrder(prev => {
        if (!prev) return null;
        if (prev.step === 1) {
          showToast('Kitchen started preparing your food! 👨‍🍳', '🍳');
          return { ...prev, step: 2, stepLabel: 'Kitchen Preparing Your Meal', etaMinutes: 15 };
        } else if (prev.step === 2) {
          showToast('Ahmad picked up your order! 🛵', '💨');
          return { ...prev, step: 3, stepLabel: 'Ahmad is on the way with your food', etaMinutes: 10 };
        } else if (prev.step === 3) {
          showToast('Your order has arrived! Enjoy! 🎉', '🥳');
          return { ...prev, step: 4, stepLabel: 'Order Delivered! Enjoy your meal 😋', etaMinutes: 0 };
        }
        return prev;
      });
    }, 8500);

    return () => clearInterval(timer);
  }, [activeOrder]);

  return (
    <AppContext.Provider
      value={{
        currentTab,
        selectTab,
        deviceMode,
        setDeviceMode,
        searchQuery,
        setSearchQuery,
        activeCategory,
        selectCategory,
        categories,
        orderAgain,
        deals,
        restaurants,
        fastDelivery,
        popularDishes,
        favorites,
        toggleFavorite,
        cart,
        addToCart,
        updateCartQty,
        appliedCoupon,
        applyCoupon,
        removeCoupon,
        driverTip,
        setDriverTip,
        selectedAddress,
        savedAddresses,
        selectAddress,
        addNewAddress,
        activeOrder,
        placeOrder,
        isDishModalOpen,
        activeModalDish,
        openDishModal,
        closeDishModal,
        isAddressModalOpen,
        openAddressModal,
        closeAddressModal,
        isNotificationsModalOpen,
        openNotificationsModal,
        closeNotificationsModal,
        isTrackingModalOpen,
        openTrackingModal,
        closeTrackingModal,
        tableBookings,
        restaurantTables,
        occupiedTableIds,
        toggleTableOccupied,
        getTableStatus,
        isBookingModalOpen,
        bookingRestaurant,
        openBookingModal,
        closeBookingModal,
        createTableBooking,
        cancelTableBooking,
        activeBookingTicket,
        openBookingTicket,
        closeBookingTicket,
        dineoutMode,
        setDineoutMode,
        dineoutRestaurants,
        dineoutPayments,
        isPayBillModalOpen,
        payBillRestaurant,
        openPayBillModal,
        closePayBillModal,
        selectedDineoutRestaurant,
        openDineoutDetail,
        closeDineoutDetail,
        payDineoutBill,
        soundEnabled,
        toggleSound,
        toasts,
        showToast,
        totals
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
