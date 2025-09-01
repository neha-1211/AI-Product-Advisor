// components/RecommendationCard.tsx
import React from "react";
import { Text, View } from "react-native";
import { Product } from "../constants/product_Catalog";

type Props = {
  product: Product;
  reason: string;
};

const RecommendationCard: React.FC<Props> = ({ product, reason }) => {
  return (
    <View
      style={{
        backgroundColor: "#fff",
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 4,
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 4 }}>
        {product.product_name}
      </Text>
      <Text style={{ fontSize: 16, color: "#4CAF50", marginBottom: 8 }}>
        ₹{product.price}
      </Text>
      <Text style={{ fontSize: 14, color: "#777", marginBottom: 6 }}>
        {product.brand} | {product.category}
      </Text>
      <Text style={{ fontSize: 14, color: "#555", marginBottom: 8 }}>
        {product.description}
      </Text>
      <Text style={{ fontSize: 14, fontStyle: "italic", color: "#222" }}>
        {reason}
      </Text>
    </View>
  );
};

export default RecommendationCard;
