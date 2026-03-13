import * as signalR from '@microsoft/signalr';
import { CHAT_HUB_URL } from '../config/env';
import { useAuthStore } from '../store/authStore';

let connection: signalR.HubConnection | undefined;

export async function connectChatHub() {
  const token = useAuthStore.getState().token;
  if (!token) return undefined;

  connection = new signalR.HubConnectionBuilder()
    .withUrl(CHAT_HUB_URL, { accessTokenFactory: () => token })
    .withAutomaticReconnect()
    .build();

  await connection.start();
  return connection;
}

export function getChatHubConnection() {
  return connection;
}
