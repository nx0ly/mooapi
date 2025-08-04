import { z } from "zod";

const MessageSchema = z.object({
  type: z.string(),
  payload: z.any(),
});

interface PlayerSpawnMessage {
  type: "playerSpawn";
}

type PlayerUpdateMessagePayload = [number, string, number, number];
interface PlayerUpdateMessage {
  type: "playerSpawn";
  payload: PlayerUpdateMessagePayload[] extends infer R
    ? R extends Array<infer T>
      ? T[]
      : never
    : never;
}

type GameMessage = PlayerSpawnMessage | PlayerUpdateMessage;
