import React from "react";

const ProductCard = ({ name, price, stock }) => {
  const formatRupiah = (value) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const isAvailable = stock > 0;

  return (
    <div
      className="product-card"
      style={{
        border: "1px solid #ddd",
        borderRadius: "6px",
        padding: "8px 10px",
        margin: "6px 0",
        textAlign: "center",
        boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        lineHeight: "1.2",
        minHeight: "50px",
      }}
    >
      <h3 style={{ fontSize: "14px", margin: "4px 0" }}>{name}</h3>

      {isAvailable ? (
        <p
          style={{
            color: "green",
            fontWeight: "600",
            margin: "2px 0",
            fontSize: "13px",
          }}
        >
          {formatRupiah(price)}
        </p>
      ) : (
        <p
          style={{
            color: "gray",
            fontStyle: "italic",
            margin: "2px 0",
            fontSize: "13px",
          }}
        >
          Stok Habis
        </p>
      )}

      <p style={{ margin: "0", fontSize: "12px", color: "#555" }}>Stok: {stock}</p>
    </div>
  );
};

export default ProductCard;