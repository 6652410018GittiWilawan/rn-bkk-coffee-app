import { useLocalSearchParams } from "expo-router";
import React from "react";
import {
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";

export default function detail() {
  // phone call function
  const handleCallApp = () => {
    const phoneNumber = params.phone as string;
    const url = `tel:${phoneNumber}`;
    Linking.openURL(url);
  };
  const handleOpenMapsApp = () => {
    const googleMap = `https://maps.google.com/?q=${params.latitude},${params.longitude}`;
    const appleMap = `http://maps.apple.com/?q=${params.latitude},${params.longitude}`;

    Linking.canOpenURL(googleMap).then((supported) => {
      if (supported) {
        Linking.openURL(googleMap);
      } else {
        Linking.openURL(appleMap);
      }
    });
  };
  const params = useLocalSearchParams();

  return (
    <ScrollView style={{ backgroundColor: "#fff7ef" }}>
      <Image
        source={{ uri: params.image_url as string }}
        style={{ width: 50, height: 50 }}
      />
      <View>
        <Text
          style={{
            fontFamily: "Kanit_700Bold",
            fontSize: 20,
            fontWeight: "bold",
          }}
        >
          {params.name as string}
        </Text>
        <Text
          style={{
            fontFamily: "Kanit_400Regular",
            fontSize: 16,
            color: "#555",
          }}
        >
          {params.district as string}
        </Text>
        <Text
          style={{
            fontFamily: "Kanit_400Regular",
            fontSize: 16,
          }}
        >
          {params.description as string}
        </Text>
        <TouchableOpacity
          onPress={handleCallApp}
          style={{
            marginTop: 10,
            paddingVertical: 15,
            backgroundColor: "#21f744",
            borderRadius: 10,
            alignItems: "center",
          }}
        >
          <Text
            style={{ fontFamily: "Kanit_700Bold", fontSize: 16, color: "#555" }}
          >
            {`📞 ${params.phone as string}`}
          </Text>
        </TouchableOpacity>
        <Text
          style={{
            fontFamily: "Kanit_400Regular",
            fontSize: 16,
            marginTop: 10,
          }}
        >
          แผนที่ร้าน
        </Text>

        <MapView
          style={{ width: "100%", height: 300 }}
          initialRegion={{
            latitude: parseFloat(params.latitude as string),
            longitude: parseFloat(params.longitude as string),
            latitudeDelta: 0.01,
            longitudeDelta: 0.01,
          }}
        >
          <Marker
            coordinate={{
              latitude: parseFloat(params.latitude as string),
              longitude: parseFloat(params.longitude as string),
            }}
            title={params.name as string}
            description={params.description as string}
            onPress={handleOpenMapsApp}
          />
        </MapView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({});
