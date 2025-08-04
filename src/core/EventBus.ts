type EventCallback = (data?: unknown) => void;
type EventBusEventTypes =
  | "ws:open"
  | "ws:close"
  | "ws:message"
  | "ws:error"
  | any;

class EventBus {
  private listeners: Map<string, EventCallback[]> = new Map();
  private a: number = 12;

  on(event: EventBusEventTypes, callback: EventCallback): void {
    if (!this.listeners.has(event)) this.listeners.set(event, []);

    this.listeners.get(event)!.push(callback);
  }

  emit(event: EventBusEventTypes, data?: unknown): void {
    const callbacks = this.listeners.get(event) || [];
    callbacks.forEach((callback) => callback(data));
  }

  off(event: EventBusEventTypes, callback: EventCallback): void {
    const callbacks = this.listeners.get(event);
    if (callbacks) {
      this.listeners.set(
        event,
        callbacks.filter((cb) => cb !== callback)
      );
    }
  }
}
