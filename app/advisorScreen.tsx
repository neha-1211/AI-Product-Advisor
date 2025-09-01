// screens/HomeScreen.tsx
import { Search } from "lucide-react-native";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import RecommendationCard from "../components/RecommendationCard";
import { recommend, Recommendation } from "../constants/recommend";

const AdvisorScreen: React.FC = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    try {
      const recs = await recommend(query);
      setResults(recs);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>AI Product Advisor</Text>
      </View>
      <View style={styles.searchRow}>
        <TextInput
          placeholder="Search..."
          placeholderTextColor="#999"
          value={query}
          onChangeText={setQuery}
          style={styles.input}
        />
        <TouchableOpacity style={styles.button} onPress={handleSearch}>
          <Search color="#000" size={22} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#fff" />
          <Text style={styles.loadingText}>Fetching recommendations...</Text>
        </View>
      ) : (
        <ScrollView style={styles.scroll}>
          {results.length === 0 ? (
            <Text style={styles.noResults}>
              No recommendations yet. Try searching!
            </Text>
          ) : (
            results.map((r, idx) => (
              <RecommendationCard
                key={idx}
                product={r.product}
                reason={r.reason}
              />
            ))
          )}
        </ScrollView>
      )}
    </KeyboardAvoidingView>
  );
};

export default AdvisorScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#000000",
    paddingVertical: 35,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 12,
    color: "#fff",
  },
  searchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    color: "#fff",
    fontSize: 15,
    height: 50,
    width: "80%",
  },
  button: {
    height: 50,
    backgroundColor: "#ffffff",
    width: 50,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  scroll: {
    marginTop: 20,
  },
  noResults: {
    color: "#555",
  },
  loaderContainer: {
    flex: 1,
    marginTop: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    marginTop: 10,
    color: "#ccc",
    fontSize: 14,
  },
  header: {
    marginTop: 5,
  },
});
