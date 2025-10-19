// TypeScript types describing the shape of ADK events and their contents.
// These mirror the structures defined in Google's ADK documentation.  You can
// extend or refine these interfaces as needed for your own application.

export interface FunctionCall {
  /** The name of the function/tool being invoked by the agent. */
  name: string;
  /** JSON-serializable arguments passed to the function call. */
  arguments: any;
}

export interface FunctionResponse {
  /** The name of the function/tool whose result is being returned. */
  name: string;
  /** Arbitrary content returned from the tool. */
  content: any;
}

export interface EventPart {
  /** Plain text emitted by the agent or supplied by the user. */
  text?: string;
  /** Structured function call payload. */
  function_call?: FunctionCall;
  /** Structured function response payload. */
  function_response?: FunctionResponse;
}

export interface EventContent {
  /** The role of the content; typically 'user' or 'agent'. */
  role?: 'user' | 'agent';
  /** A list of parts composing the content.  Each part may contain text,
   *  function calls or responses.  The order of parts matters. */
  parts: EventPart[];
}

export interface StateDelta {
  /** A partial update to the session state.  Keys and values are
   *  application-specific.  Deltas are shallow-merged into the existing
   *  state. */
  [key: string]: any;
}

export interface ArtifactDelta {
  /** Map of artifact identifiers to metadata or content.  The exact shape
   *  depends on the agent implementation.  For the purposes of this demo
   *  we treat it as `any` and handle rendering in a placeholder way. */
  [key: string]: any;
}

export interface EventActions {
  /** State updates to apply when this event is processed. */
  state_delta?: StateDelta;
  /** Artifact updates delivered with this event. */
  artifact_delta?: ArtifactDelta;
}

export interface AdkEvent {
  /** A unique identifier for this event. */
  id: string;
  /** The invocation identifier.  All events in a single request/response cycle
   *  share the same invocation_id. */
  invocation_id: string;
  /** The author of the event ('user' or 'agent'). */
  author: string;
  /** Timestamp in seconds since epoch. */
  timestamp?: number;
  /** True if this event is an intermediate, partial streaming chunk. */
  partial?: boolean;
  /** Structured content for the event. */
  content: EventContent;
  /** Optional actions associated with the event (state deltas, artifacts). */
  actions?: EventActions;
  /** Indicates whether this event marks the end of a response.  If true
   *  streaming for this invocation should stop. */
  is_final_response?: boolean;
  /** Error message, if the event represents an error condition. */
  error?: string;
}