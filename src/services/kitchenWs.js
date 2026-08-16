import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

let client;

export const connectKitchenWS = (branchId, onMessage) => {
  client = new Client({
    webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
    reconnectDelay: 5000,
    onConnect: () => {
      client.subscribe(`/topic/branch/${branchId}/orders`, msg => {
        onMessage(JSON.parse(msg.body));
      });
    }
  });
  client.activate();
};

export const disconnectKitchenWS = () => {
  if (client) client.deactivate();
};
