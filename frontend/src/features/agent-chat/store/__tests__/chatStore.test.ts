import { renderHook, act } from '@testing-library/react';
import { useChatStore } from '../chatStore';
import type { AdkEvent } from '../../types';

describe('chatStore', () => {
  beforeEach(() => {
    // Reset the store before each test
    const { result } = renderHook(() => useChatStore());
    act(() => {
      result.current.clear();
    });
  });

  it('initializes with empty events', () => {
    const { result } = renderHook(() => useChatStore());
    expect(result.current.events).toEqual([]);
  });

  it('adds events correctly', () => {
    const { result } = renderHook(() => useChatStore());
    
    const event: AdkEvent = {
      id: '1',
      invocation_id: 'inv1',
      author: 'user',
      content: {
        role: 'user',
        parts: [{ text: 'Hello' }],
      },
      is_final_response: true,
    };

    act(() => {
      result.current.addEvent(event);
    });

    expect(result.current.events).toHaveLength(1);
    expect(result.current.events[0]).toEqual(event);
  });

  it('updates session state correctly', () => {
    const { result } = renderHook(() => useChatStore());
    
    const newState = { topic: 'testing', count: 5 };

    act(() => {
      result.current.updateSessionState(newState);
    });

    expect(result.current.sessionState).toEqual(newState);
  });

  it('sets streaming state correctly', () => {
    const { result } = renderHook(() => useChatStore());
    
    expect(result.current.isStreaming).toBe(false);

    act(() => {
      result.current.setStreaming(true);
    });

    expect(result.current.isStreaming).toBe(true);

    act(() => {
      result.current.setStreaming(false);
    });

    expect(result.current.isStreaming).toBe(false);
  });

  it('clears all state correctly', () => {
    const { result } = renderHook(() => useChatStore());
    
    const event: AdkEvent = {
      id: '1',
      invocation_id: 'inv1',
      author: 'user',
      content: {
        role: 'user',
        parts: [{ text: 'Hello' }],
      },
      is_final_response: true,
    };

    act(() => {
      result.current.addEvent(event);
      result.current.updateSessionState({ test: 'data' });
      result.current.setStreaming(true);
    });

    expect(result.current.events).toHaveLength(1);

    act(() => {
      result.current.clear();
    });

    expect(result.current.events).toEqual([]);
    expect(result.current.sessionState).toEqual({});
    expect(result.current.isStreaming).toBe(false);
  });

  it('maintains event order when adding multiple events', () => {
    const { result } = renderHook(() => useChatStore());
    
    const events: AdkEvent[] = [
      {
        id: '1',
        invocation_id: 'inv1',
        author: 'user',
        content: { role: 'user', parts: [{ text: 'First' }] },
        is_final_response: true,
      },
      {
        id: '2',
        invocation_id: 'inv2',
        author: 'agent',
        content: { role: 'model', parts: [{ text: 'Second' }] },
        is_final_response: true,
      },
      {
        id: '3',
        invocation_id: 'inv3',
        author: 'user',
        content: { role: 'user', parts: [{ text: 'Third' }] },
        is_final_response: true,
      },
    ];

    act(() => {
      events.forEach((event) => result.current.addEvent(event));
    });

    expect(result.current.events).toHaveLength(3);
    expect(result.current.events[0].id).toBe('1');
    expect(result.current.events[1].id).toBe('2');
    expect(result.current.events[2].id).toBe('3');
  });
});
