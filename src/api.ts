/*
 * @example
 */

import MessageHandler from "./core/MessageHandler";
import { GameState } from "./types/GameState";

// this is a test, probally will delete next commit

export class MooMooAPI {
  private wsManager: WebSocketManager;
  private messageHandler: MessageHandler;
  private eventBus: EventBus;
  private plugins: Plugin[] = [];
  private gameState: GameState = { myPlayer: null, isLoaded: false };

  constructor() {
    this.eventBus = new EventBus();
    this.wsManager = new WebSocketManager(null, this.eventBus);
    this.messageHandler = new MessageHandler();
  }

  // this stupid so rewrite anyways
  private checkIfGameLoaded(): void {
    const interval = setInterval(() => {
      if (this.wsManager.isLoaded) {
        this.gameState.isLoaded = true;
        //this.gameState.myPlayer = this.wsManager.
        this.eventBus.emit("game:loaded");
        clearInterval(interval);
      }
    });
  }
}
