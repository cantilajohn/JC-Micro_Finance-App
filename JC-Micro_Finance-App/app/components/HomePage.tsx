import React, { useState, useContext } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Modal,
  TouchableWithoutFeedback,
} from "react-native";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Colors } from "../constants/theme";
import { ThemeContext } from "../context/ThemeContext";

const { width } = Dimensions.get("window");

const HomePage = () => {
  const router = useRouter();
  const [acctOpen, setAcctOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const colors = Colors[theme];

  const features = [
    { icon: "smartphone" as const, label: "Mobile App", route: "/mobile-app" },
    { icon: "cash-multiple" as const, label: "Quick Loans", route: "/quick-loans" },
    { icon: "download" as const, label: "Download", route: "/documents" },
    { icon: "file-document" as const, label: "Documents", route: "/products" },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.headerBackground, borderBottomColor: colors.headerBorder }]}>
        <View>
          <Text style={[styles.logo, { color: colors.accent }]}>JC-MicroFinance</Text>
          <Text style={[styles.tagline, { color: colors.accent }]}>Finance</Text>
        </View>
        <View style={styles.headerRight}>
          <View style={styles.accountWrapper}>
            <TouchableOpacity
              style={[styles.accountBtn, { backgroundColor: colors.secondary }]}
              onPress={() => setAcctOpen((v) => !v)}
            >
              <Text style={[styles.accountText, { color: colors.accent }]}>Account</Text>
              <MaterialCommunityIcons
                name={acctOpen ? "chevron-up" : "chevron-down"}
                size={20}
                color={colors.primary}
              />
            </TouchableOpacity>

            {acctOpen && (
              <Modal transparent visible animationType="none" onRequestClose={() => setAcctOpen(false)}>
                <TouchableWithoutFeedback onPress={() => setAcctOpen(false)}>
                  <View style={styles.modalOverlay} />
                </TouchableWithoutFeedback>

                <View style={[styles.dropdownMenuModal, { backgroundColor: colors.headerBackground, borderColor: colors.headerBorder }]}> 
                  <TouchableOpacity
                    style={styles.dropdownItem}
                    onPress={() => {
                      setAcctOpen(false);
                    }}
                  >
                    <Text style={[styles.dropdownText, { color: colors.text }]}>My Profile</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.dropdownItem}
                    onPress={() => {
                      setAcctOpen(false);
                    }}
                  >
                    <Text style={[styles.dropdownText, { color: colors.text }]}>Sign Out</Text>
                  </TouchableOpacity>
                  <View
                    style={{
                      height: 1,
                      backgroundColor: colors.headerBorder,
                      marginVertical: 4,
                    }}
                  />
                  <TouchableOpacity
                    style={styles.dropdownItem}
                    onPress={() => {
                      toggleTheme();
                      setAcctOpen(false);
                    }}
                  >
                    <MaterialCommunityIcons
                      name={theme === 'dark' ? 'brightness-7' : 'brightness-4'}
                      size={16}
                      color={colors.accent}
                      style={{ marginRight: 8 }}
                    />
                    <Text style={[styles.dropdownText, { color: colors.accent }]}> 
                      {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </Modal>
            )}
          </View>

          <TouchableOpacity onPress={() => setMenuOpen(true)} accessibilityLabel="Open menu">
            <MaterialCommunityIcons name="menu" size={28} color={colors.text} />
          </TouchableOpacity>
          {menuOpen && (
            <Modal transparent visible animationType="fade" onRequestClose={() => setMenuOpen(false)}>
              <TouchableWithoutFeedback onPress={() => setMenuOpen(false)}>
                <View style={styles.modalOverlay} />
              </TouchableWithoutFeedback>

              <View style={[styles.menuModal, { backgroundColor: colors.headerBackground, borderColor: colors.headerBorder }]} accessibilityLabel="Menu modal">
                <TouchableOpacity
                  onPress={() => setMenuOpen(false)}
                  style={[styles.returnBtn, { backgroundColor: colors.secondary }]}
                  accessibilityLabel="Close menu"
                >
                  <MaterialCommunityIcons name="arrow-left" size={18} color={colors.text} />
                  <Text style={[styles.returnBtnText, { color: colors.text }]}>Back</Text>
                </TouchableOpacity>
              </View>
            </Modal>
          )}
        </View>
      </View>

      {/* Hero Banner */}
      <View style={[styles.heroBanner, { backgroundColor: colors.primary }]}>
        <Text style={styles.heroTitle}>Fast Loans, Easy Installments!</Text>
        <Text style={styles.heroSubtitle}>
          Get an easy loan and flexible installments with your app!
        </Text>
        <TouchableOpacity style={styles.getStartedBtn}>
          <Text style={[styles.getStartedText, { color: colors.primary }]}>Get Started Now</Text>
        </TouchableOpacity>

        {/* Phone Mockups Placeholder */}
        <View style={styles.phoneMockups}>
          <View style={[styles.phoneMockup, { marginRight: 10 }]}>
            <View style={styles.phoneScreen}>
              <MaterialCommunityIcons
                name="smartphone"
                size={60}
                color="rgba(255,255,255,0.3)"
              />
            </View>
          </View>
          <View style={styles.phoneMockup}>
            <View style={styles.phoneScreen}>
              <MaterialCommunityIcons
                name="smartphone"
                size={60}
                color="rgba(255,255,255,0.3)"
              />
            </View>
          </View>
        </View>
      </View>

      {/* Features Section */}
      <View style={[styles.featuresSection, { backgroundColor: colors.featureBackground }]}>
        {features.map((feature, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.featureItem}
            onPress={() => router.push(feature.route as any)}
          >
            <View style={[styles.featureIcon, { backgroundColor: theme === 'dark' ? "rgba(96, 165, 232, 0.2)" : "rgba(42, 142, 223, 0.1)" }]}>
              <MaterialCommunityIcons
                name={feature.icon}
                size={32}
                color={colors.primary}
              />
            </View>
            <Text style={[styles.featureLabel, { color: colors.text }]}>{feature.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Why Choose Section */}
      <View style={[styles.whyChooseSection, { backgroundColor: colors.whyChooseBackground }]}>
        <Text style={[styles.whyChooseTitle, { color: colors.text }]}>
          Why choose our app for your loans?
        </Text>

        <View style={styles.benefitsList}>
          <View style={styles.benefitItem}>
            <MaterialCommunityIcons
              name="check-circle"
              size={24}
              color={colors.primary}
            />
            <Text style={[styles.benefitText, { color: colors.text }]}>Lowest interest & monthly rates</Text>
          </View>
          <View style={styles.benefitItem}>
            <MaterialCommunityIcons
              name="check-circle"
              size={24}
              color={colors.primary}
            />
            <Text style={[styles.benefitText, { color: colors.text }]}>Fast approval process</Text>
          </View>
          <View style={styles.benefitItem}>
            <MaterialCommunityIcons
              name="check-circle"
              size={24}
              color={colors.primary}
            />
            <Text style={[styles.benefitText, { color: colors.text }]}>Flexible payment options</Text>
          </View>
          <View style={styles.benefitItem}>
            <MaterialCommunityIcons
              name="check-circle"
              size={24}
              color={colors.primary}
            />
            <Text style={[styles.benefitText, { color: colors.text }]}>24/7 customer support</Text>
          </View>
        </View>

        <TouchableOpacity style={[styles.chatBtn, { backgroundColor: colors.primary }]}>
          <MaterialCommunityIcons
            name="chat-outline"
            size={20}
            color="white"
            style={{ marginRight: 8 }}
          />
          <Text style={styles.chatBtnText}>Chat with Us</Text>
        </TouchableOpacity>
      </View>

      {/* Footer */}
      <View style={[styles.footer, { backgroundColor: colors.footerBackground }]}>
        <Text style={[styles.footerText, { color: colors.footerText }]}>© JC-MicroFinance 2026 .</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
    overflow: "visible",
    zIndex: 1000,
    elevation: 1000,
  },
  logo: {
    fontSize: 20,
    fontWeight: "800",
    color: "#398ee3",
    letterSpacing: 1,
  },
  tagline: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  accountBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: "#f5f5f5",
  },
  accountText: {
    color: "#2a8edf",
    fontWeight: "600",
    marginRight: 4,
  },
  accountWrapper: {
    position: "relative",
    overflow: "visible",
    zIndex: 999,
    elevation: 999,
  },
  dropdownMenu: {
    position: "absolute",
    top: 46,
    right: 0,
    backgroundColor: "white",
    borderRadius: 8,
    paddingVertical: 6,
    minWidth: 140,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 20,
    zIndex: 1000,
    borderWidth: 1,
    borderColor: "#eee",
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  dropdownText: {
    fontSize: 14,
    color: "#333",
  },
  modalOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
  },
  dropdownMenuModal: {
    position: 'absolute',
    top: 56,
    right: 20,
    borderRadius: 8,
    paddingVertical: 6,
    minWidth: 160,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 30,
    zIndex: 2000,
    borderWidth: 1,
  },
  menuModal: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 0,
    width: '70%',
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 30,
    zIndex: 2000,
    justifyContent: 'flex-start',
  },
  returnBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 10,
  },
  returnBtnText: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  heroBanner: {
    backgroundColor: "#4c8adc",
    paddingHorizontal: 20,
    paddingTop: 30,
    paddingBottom: 40,
    alignItems: "center",
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "white",
    textAlign: "center",
    marginBottom: 12,
  },
  heroSubtitle: {
    fontSize: 15,
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
    marginBottom: 20,
    lineHeight: 22,
  },
  getStartedBtn: {
    backgroundColor: "white",
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 25,
    marginBottom: 30,
  },
  getStartedText: {
    color: "#2a8edf",
    fontWeight: "700",
    fontSize: 16,
    textAlign: "center",
  },
  phoneMockups: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "flex-end",
    marginTop: 20,
    gap: 10,
  },
  phoneMockup: {
    width: 100,
    height: 180,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 15,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  phoneScreen: {
    width: "100%",
    height: "100%",
    borderRadius: 13,
    backgroundColor: "rgba(255,255,255,0.1)",
    justifyContent: "center",
    alignItems: "center",
  },
  featuresSection: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 10,
    paddingVertical: 30,
    backgroundColor: "#f8f9fa",
    flexWrap: "wrap",
    gap: 15,
  },
  featureItem: {
    alignItems: "center",
    width: "18%",
    minWidth: 70,
  },
  featureIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "rgba(255, 77, 109, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  featureLabel: {
    fontSize: 12,
    color: "#333",
    textAlign: "center",
    fontWeight: "500",
  },
  whyChooseSection: {
    paddingHorizontal: 20,
    paddingVertical: 30,
    backgroundColor: "#e8f1f5",
  },
  whyChooseTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 20,
    lineHeight: 30,
  },
  benefitsList: {
    marginBottom: 25,
  },
  benefitItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 12,
  },
  benefitText: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
    flex: 1,
  },
  chatBtn: {
    backgroundColor: "#2a8edf",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  chatBtnText: {
    color: "white",
    fontWeight: "700",
    fontSize: 16,
  },
  footer: {
    paddingVertical: 20,
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  },
  footerText: {
    fontSize: 12,
    color: "#999",
  },
});

export default HomePage;
