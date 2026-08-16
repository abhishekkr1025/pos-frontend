import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

let client;

export const connectWS = (branchId, onOrder) => {
  client = new Client({
    webSocketFactory: () => new SockJS("http://localhost:8080/ws"),
    onConnect: () => {
      client.subscribe(`/topic/branch/${branchId}/orders`, msg => {
        onOrder(JSON.parse(msg.body));
      });
    }
  });
  client.activate();
};
