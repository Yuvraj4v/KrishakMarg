import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useLanguage } from "../contexts/LanguageContext";

export default function ChatbotScreen() {
  const { t } = useLanguage();
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    {
      sender: "bot",
      text: "🤖 This is a demo chatbot. Full AI features coming soon!",
    },
  ]);

  function sendMessage() {
    if (!message.trim()) return;

    const userMsg = { sender: "user", text: message };
    const botReply = {
      sender: "bot",
      text: "⚙️ AI chatbot will be added soon. This is a placeholder reply.",
    };

    setChat((prev) => [...prev, userMsg, botReply]);
    setMessage("");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🤖 {t("chatbot")}</Text>

      <ScrollView style={styles.chatBox}>
        {chat.map((c, i) => (
          <View
            key={i}
            style={c.sender === "user" ? styles.userBubble : styles.botBubble}
          >
            <Text style={styles.msg}>{c.text}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          placeholder="Type your message..."
          value={message}
          onChangeText={setMessage}
        />

        <TouchableOpacity style={styles.btn} onPress={sendMessage}>
          <Text style={styles.btnText}>{t("send")}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6fff6",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "900",
    color: "#1b5e20",
    textAlign: "center",
    marginBottom: 10,
  },
  chatBox: {
    flex: 1,
    marginTop: 10,
  },
  userBubble: {
    alignSelf: "flex-end",
    backgroundColor: "#2e7d32",
    padding: 12,
    borderRadius: 12,
    marginVertical: 6,
    maxWidth: "80%",
  },
  botBubble: {
    alignSelf: "flex-start",
    backgroundColor: "#dfffe0",
    padding: 12,
    borderRadius: 12,
    marginVertical: 6,
    maxWidth: "80%",
  },
  msg: {
    color: "#000",
  },
  row: {
    flexDirection: "row",
    marginTop: 10,
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  btn: {
    backgroundColor: "#2e7d32",
    paddingHorizontal: 16,
    justifyContent: "center",
    borderRadius: 10,
    marginLeft: 10,
  },
  btnText: {
    color: "#fff",
    fontWeight: "700",
  },
});
