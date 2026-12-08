import React from 'react';
import { useApp } from '../context/AppContext';
import { Header } from '../components/layout/Header';
import { HeroBanner } from '../components/home/HeroBanner';
import { SearchBar } from '../components/home/SearchBar';
import { Categories } from '../components/home/Categories';
import { OrderAgain } from '../components/home/OrderAgain';
import { DealsSection } from '../components/home/DealsSection';
import { PopularRestaurants } from '../components/home/PopularRestaurants';
import { FastDelivery } from '../components/home/FastDelivery';
import { PopularDishes } from '../components/home/PopularDishes';
import { DineoutView } from '../components/home/DineoutView';

export const HomePage: React.FC = () => {
  const { dineoutMode } = useApp();

  return (
    <div className="space-y-4">
      {/* 1. Header */}
      <Header />

      {dineoutMode ? (
        <DineoutView />
      ) : (
        <>
          {/* 2. Hero Banner */}
          <HeroBanner />

          {/* 3. Search Bar */}
          <SearchBar />

          {/* 4. Categories */}
          <Categories />

          {/* 5. Order Again */}
          <OrderAgain />

          {/* 6. Deals For You */}
          <DealsSection />

          {/* 7. Popular Restaurants Near You */}
          <PopularRestaurants />

          {/* 8. Fast Delivery 15 Min Or Less */}
          <FastDelivery />

          {/* 9. Popular Right Now (2-Column Grid) */}
          <PopularDishes />
        </>
      )}
    </div>
  );
};
