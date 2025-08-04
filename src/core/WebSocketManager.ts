interface WebSocketConfig {
  //websocket: WebSocket;
  reconnectInterval?: number;
}

type WebSocketEventTypes = "onopen" | "onclose" | "onmessage" | "onerror";

class WebSocketManager {
  private ws: WebSocket | null = null;
  public isLoaded: boolean = false;
  //private config: WebSocketConfig;
  private eventBus: EventBus;

  constructor(
    websocket: WebSocket | null,
    /*config: WebSocketConfig,*/ eventBus: EventBus
  ) {
    //this.config = { reconnectInterval: 5000, ...config };
    this.eventBus = eventBus;

    this.ws = websocket;
    ["onopen", "onclose", "onmessage", "onerror"].forEach((eventType) =>
      this.ws?.addEventListener(eventType, (event) =>
        this.handleWebSocketEvent(eventType as WebSocketEventTypes, event)
      )
    );
  }

  handleWebSocketEvent(eventType: WebSocketEventTypes, event: any) {
    switch (eventType) {
      case "onopen":
        this.eventBus.emit("ws:open");
        this.isLoaded = true;
        break;

      case "onmessage":
        this.eventBus.emit("ws:message", new Uint8Array(event.data));
        break;

      default:
        break;
    }
  }

  send(payload: ArrayBuffer): void | Error {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(payload);
    } else throw new Error("WebSocket not connected, cannot send message");
  }

  close(): void {
    this.ws?.close();
  }
}
