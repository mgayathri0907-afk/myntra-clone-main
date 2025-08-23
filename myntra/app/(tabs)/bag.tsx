import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import { useRouter } from "expo-router";
import { getItem } from "expo-secure-store";
import { Heart, Trash2, Minus, Plus } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
} from "react-native";

const bagItems = [
  {
    id: 1,
    name: "White Cotton T-Shirt",
    brand: "H&M",
    size: "L",
    price: 799,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Blue Denim Jacket",
    brand: "Levis",
    size: "M",
    price: 2999,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?w=500&auto=format&fit=crop",
  },
];

export default function Bag() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth()
  const [bag, setbag] = useState<any>(null);
  useEffect(() => {
    
    fetchproduct();
  }, [user]);
  const fetchproduct = async () => {
      try {
        setIsLoading(true)
        const bag = await axios.get(
          'https://192.168.1.6:5000/bag/${user?._id}'
        );
        setbag(bag.data)
      } catch (error) {
        console.log(error)
        setIsLoading(false)
      } finally {
        setIsLoading(true)
      }
    };
  if (!user) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Shopping Bag</Text>
        </View>
        <View style={styles.emptyState}>
          <Heart size={64} color="#ff3f6c" />
          <Text style={styles.emptyTitle}>Please login to view your bag</Text>
          <TouchableOpacity
            style={styles.loginButton}
            onPress={() => router.push("/login")}
          >
            <Text style={styles.loginButtonText}>LOGIN</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }
  if (isLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#ff3f6c" />
      </View>
    );
  }
  const total = bag?.reduce(
    (sum: any, item: any) => sum + item.price * item.quantity,
    0
  );
  const handledelete = async (itemid: any) => {
   try {
      await axios.delete('https://192.168.1.6:5000/bag/${itemid}')
      fetchproduct();

   } catch(error) {
    console.log(error)
   }
  }
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Shopping Bag</Text>
      </View>
      <ScrollView style={styles.content}>
        {bag.map((item: any) => (
          <View key={item._id} style={styles.bagItem}>
            <Image
              source={{ uri: item.productId.images[0] }}
              style={styles.itemImage}
            />
            <View style={styles.itemInfo}>
              <Text style={styles.brandName}>{item.brand}</Text>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemName}>Size: {item.productId.price}</Text>

              <View style={styles.quantityContainer}>
                <TouchableOpacity style={styles.quantityButton}>
                  <Minus size={20} color="#3e3e3e" />
                </TouchableOpacity>
                <Text style={styles.quantity}>{item.quantity}</Text>
                <TouchableOpacity>
                  <Plus size={20} color="#3e3e3e" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.removeButton} onPress={() => handledelete(item._id)}>
                  <Trash2 size={20} color="#ff3f6c" />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={styles.footer}>
        <View style={styles.emptyState}>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>Total Amount</Text>
            <Text style={styles.price}>₹{total}</Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push("/checkout")}
          >
            <Text style={styles.price}>PLACE ORDER</Text>
          </TouchableOpacity>
        </View>
      </View >
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    padding: 16,
    paddingTop: 50,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    alignItems: "center",
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
  },
  content: {
    padding: 12,
  },
  wishlistItem: {
    flexDirection: "row",
    marginBottom: 16,
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    overflow: "hidden",
  },
  itemImage: {
    width: 100,
    height: 100,
    borderTopLeftRadius: 10,
    borderBottomLeftRadius: 10,
  },
  itemInfo: {
    flex: 1,
    padding: 10,
    justifyContent: "space-between",
  },
  brandName: {
    fontWeight: "bold",
    fontSize: 16,
  },
   bagItem: { 
    flexDirection: "row", 
    marginBottom: 16, 
    padding: 8, 
    borderWidth: 1, 
    borderColor: "#eee", 
    borderRadius: 8, 
    backgroundColor: "#fafafa" 
  },
  itemName: {
    fontSize: 14,
    color: "#333",
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8
  },
  quantityButton: { padding: 4 },
  quantity: { marginHorizontal: 8 },
  removeButton: { marginLeft: 8 },
  priceContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginTop: 10,
  },

  price: {
    fontSize: 16,
    fontWeight: "600",
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "bold",
  },
  totalPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ff3f6c",
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    backgroundColor: "#fff",
  },
  checkoutButton: {
    marginTop: 12,
    backgroundColor: "#ff3f6c",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  checkoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyTitle: {
    fontSize: 18,
    marginTop: 12,
    textAlign: "center",
  },
  loginButton: {
    marginTop: 20,
    padding: 12,
    backgroundColor: "#ff3f6c",
    borderRadius: 8,
  },
  loginButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});




