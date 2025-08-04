import { MooMooAPI } from "./api";

class GameAPI {
  private wsManager: WebSocketManager;
  //private messageHandler: MessageHandler;
  private eventBus: EventBus;
  private plugins: Plugin[] = [];

  constructor() {
    this.eventBus = new EventBus();
    let websocket: null | WebSocket = null;
    new Proxy(WebSocket.prototype.send, {
      apply(target, ws, args) {
        websocket = ws;
      },
    });
    this.wsManager = new WebSocketManager(websocket, this.eventBus);
  }

  registerPlugin(plugin: Plugin): void {
    this.plugins.push(plugin);
    plugin.initialize(this.eventBus);
  }

  destroyPlugins(): void {
    this.plugins.forEach((plugin) => plugin.destroy());
  }
}

(window as any).MooMooAPI = MooMooAPI;
