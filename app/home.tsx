import { supabase } from "@/services/supabase";
import { CoffeeShop } from "@/types";
import { router } from "expo-router";
import React, { useEffect } from "react";
import {
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function home() {
  const [shops, setShops] = React.useState<CoffeeShop[]>([]);

  useEffect(() => {
    const fetchCoffeeShops = async () => {
      const { data, error } = await supabase
        .from("coffee_shop")
        .select("*")
        .order("name", { ascending: true });
      if (error) {
        Alert.alert("Error fetching coffee shops", error.message);
      } else {
        setShops(data as CoffeeShop[]);
      }
    };
    fetchCoffeeShops();
  }, []);
  const renderShopItem = ({ item }: { item: CoffeeShop }) => (
    <TouchableOpacity
      style={styles.cardItem}
      onPress={() =>
        router.push({
          pathname: "/detail",
          params: {
            id: item.id,
            name: item.name,
            district: item.district,
            description: item.description,
            latitude: item.latitude,
            longitude: item.longitude,
            image_url: item.image_url,
            phone: item.phone,
            created_at: item.created_at,
          },
        })
      }
    >
      <Image
        source={{ uri: item.image_url }}
        style={{ width: 50, height: 50 }}
      />
      <View style={{ marginLeft: 10, justifyContent: "center" }}>
        <Text style={styles.shopName}>{item.name}</Text>
        <Text style={styles.districtText}>🚩 {item.district}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={{ backgroundColor: "#fff7ef" }}>
      <FlatList
        contentContainerStyle={{ padding: 15 }}
        showsVerticalScrollIndicator={false}
        data={shops}
        keyExtractor={(item) => item.id}
        renderItem={renderShopItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  districtText: {
    fontFamily: "Kanit_400Regular",
    fontSize: 14,
    color: "#555",
  },
  shopName: {
    fontFamily: "Kanit_700Bold",
    fontSize: 18,
  },
  cardItem: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#ddd",
    margin: 10,
    padding: 10,
    borderRadius: 5,
  },
});
