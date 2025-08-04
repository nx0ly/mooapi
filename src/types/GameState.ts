export interface PlayerState {
  id: string;
  name: string;
  x: number;
  y: number;
  health: number;
  resources: {
    wood: number;
    stone: number;
    food: number;
    gold: number;
  };
}

export interface GameState {
  myPlayer: PlayerState | null;
  isLoaded: boolean;
}
