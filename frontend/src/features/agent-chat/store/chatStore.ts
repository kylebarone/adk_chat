import { create } from 'zustand';
import type { AdkEvent, StateDelta } from '../types';

/**
 * Chat store state.  This Zustand store centralizes the state used by the
 * agent chat feature.  It holds the list of events, the merged session
 * state, whether an agent response is currently streaming, and exposes
 * actions to update that state.
 */
interface ChatState {
  events: AdkEvent[];
  sessionState: Record<string, any>;
  isStreaming: boolean;
  /** Append a new event to the list and merge any state deltas. */
  addEvent: (event: AdkEvent) => void;
  /** Merge a state delta into the session state. */
  updateSessionState: (delta: StateDelta) => void;
  /** Set the streaming flag. */
  setStreaming: (value: boolean) => void;
  /** Reset the chat state (e.g. when switching sessions). */
  clear: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  events: [],
  sessionState: {},
  isStreaming: false,
  addEvent: (event) =>
    set((state) => {
      let newState = state.sessionState;
      if (event.actions?.state_delta) {
        newState = { ...state.sessionState, ...event.actions.state_delta };
      }
      return {
        events: [...state.events, event],
        sessionState: newState,
      };
    }),
  updateSessionState: (delta) =>
    set((state) => ({ sessionState: { ...state.sessionState, ...delta } })),
  setStreaming: (value) => set(() => ({ isStreaming: value })),
  clear: () => set(() => ({ events: [], sessionState: {}, isStreaming: false })),
}));