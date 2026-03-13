import React, { useEffect, useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { ScreenShell } from '../../components/ScreenShell';
import { connectChatHub, getChatHubConnection } from '../../services/chatHub';

export default function ChatScreen() {
  const [message, setMessage] = useState('Hello, I need urgent help.');
  const [log, setLog] = useState<string[]>([]);

  useEffect(() => {
    connectChatHub()
      .then((connection) => {
        connection?.on('ReceiveMessage', (payload) => setLog((current) => [...current, payload.message]));
      })
      .catch(() => setLog((current) => [...current, 'Chat hub unavailable in current environment.']));
  }, []);

  async function send() {
    const connection = getChatHubConnection();
    if (!connection) {
      Alert.alert('Chat unavailable', 'SignalR hub is not connected yet.');
      return;
    }

    await connection.invoke('SendMessage', '11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', '33333333-3333-3333-3333-333333333333', message);
    setLog((current) => [...current, `You: ${message}`]);
  }

  return (
    <ScreenShell title="Chat" subtitle="Real-time customer/provider messaging over SignalR.">
      <TextInput value={message} onChangeText={setMessage} placeholder="Type a message" style={{ backgroundColor: 'white', padding: 14, borderRadius: 12 }} />
      <Button title="Send Test Message" onPress={send} />
      {log.map((item, index) => <View key={`${item}-${index}`}><Text>{item}</Text></View>)}
    </ScreenShell>
  );
}
