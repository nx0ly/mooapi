import { z } from "zod";

const MessageSchema = z.object({
  type: z.string(),
  payload: z.any(),
});

type Message = z.infer<typeof MessageSchema>;

export default class MessageHandler {
  private eventBus: EventBus;

  constructor() {
    this.eventBus = new EventBus();
    this.eventBus.on("ws:message", this.handleMessage.bind(this));
  }

  private handleMessage(data: unknown): void {
    const result = MessageSchema.safeParse(data);

    if (!result.success || result.data.type) return;

    let { type, payload } = result.data;
    this.eventBus.emit(`message:${type}`, payload);
  }

  registerMessageType(
    type: string,
    callback: (payload: unknown) => void
  ): void {
    this.eventBus.on(`message:${type}`, callback);
  }
}
