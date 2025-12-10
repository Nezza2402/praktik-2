import React, { useState } from "react";
import "./App.css";
import UserProfile from "./components/UserProfile.jsx";
import ProductCard from "./components/ProductCard.jsx";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const userData = {
    name: "Nezza Anggraini Yolandari",
    email: "nezza@example.com",
    avatar: "/vite.svg",
    joinDate: "2023-01-15",
  };

  // Daftar produk
  const products = [
    { name: "Nike Air Zoom Pegasus 40", price: 1899000, stock: 5 },
    { name: "Adidas Ultraboost 22", price: 2999000, stock: 0 },
    { name: "Converse Chuck Taylor High", price: 899000, stock: 3 },
    { name: "New Balance 574 Classic", price: 1599000, stock: 10 },
    { name: "Puma RS-X Retro", price: 1750000, stock: 0 },
  ];

  return (
    <div className="App">
      <h1 style={{ textAlign: "center" }}>Demo JSX dan Rendering</h1>

      {/* Toggle login state */}
      <div className="login-container">
        <button
          className={`login-btn ${isLoggedIn ? "logout" : ""}`}
          onClick={() => setIsLoggedIn(!isLoggedIn)}
        >
          {isLoggedIn ? "Logout" : "Login"}
        </button>
      </div>

      {/* Component dengan conditional rendering */}
      <UserProfile user={userData} isLoggedIn={isLoggedIn} />

      {/* Dynamic styling */}
      <div
        style={{
          padding: "20px",
          margin: "10px 0",
          textAlign: "center",
          backgroundColor: isLoggedIn ? "#d4edda" : "#f8d7da",
          border: `2px solid ${isLoggedIn ? "#c3e6cb" : "#f5c6cb"}`,
          borderRadius: "5px",
        }}
      >
        Status: {isLoggedIn ? "✅ Berhasil login" : "❌ Belum login"}
      </div>

      {/* Komponen ProductCard */}
      <h2>Daftar Produk</h2>
      {products.map((item, index) => (
        <ProductCard
          key={index}
          name={item.name}
          price={item.price}
          stock={item.stock}
        />
      ))}
    </div>
  );
}

export default App;