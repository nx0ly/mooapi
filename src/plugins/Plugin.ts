interface Plugin {
  initialize(eventBus: EventBus): void;
  destroy(): void;
}
