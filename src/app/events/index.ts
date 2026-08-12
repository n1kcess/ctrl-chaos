export interface GameEvent {
  id: string;
  triggerClick: number;
  once?: boolean;
  onTrigger: () => void;
}

export const gameEvents: GameEvent[] = [];