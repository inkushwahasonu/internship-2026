"use client";
import React from "react";
import "./HomePage.css";
import Header from "../layouts/Header";
import HomeBanner from "./HomeBanner";
import HomeCategory from "./HomeCategory";
import Footer from "../layouts/Footer";
import FeaturedProducts from "./FeaturedProducts";

const HomePage: React.FC = () => {
  return (
    <div className="store-container">
      <Header />
      {/* Header section with Navbar */}
      <HomeBanner />
      {/* Main marketing Content */}
      <HomeCategory />
      <FeaturedProducts />
      <Footer />
    </div>
  );
};
export default HomePage;
