class TestPlugin extends Plugin {
  private eventBus: EventBus;

  constructor(eventBus: EventBus) {
    super();

    this.eventBus = eventBus;
  }

  initialize(): void {
    this.eventBus.on("message:playerSpawn", (payload) => {
      console.log("Player Spawned!");
    });
  }
}
