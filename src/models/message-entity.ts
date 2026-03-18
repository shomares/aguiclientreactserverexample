/**
 * Union type defining all supported message types in the AG-UI system
 * 
 * This type determines which React component will be rendered for a given message.
 * New message types can be added here and corresponding components registered
 * in the component registry.
 * 
 * @example
 * ```typescript
 * // Adding a new message type
 * export type MessageType = "TEXT_MESSAGE" | "CAROUSEL_MESSAGE" | "CHART_MESSAGE";
 * ```
 */
export type MessageType = "TEXT_MESSAGE" | "CAROUSEL_MESSAGE";

/**
 * Core message entity interface for the AG-UI chat system
 * 
 * This interface defines the structure of all messages that flow through the
 * chat system, supporting both simple text messages and complex component-based messages.
 * 
 * @interface MessageEntity
 * 
 * @property content - The main text content of the message
 * @property role - The sender role (e.g., "user", "assistant", "system")
 * @property id - Optional unique identifier for the message
 * @property type - Optional message type that determines rendering behavior
 * @property componentData - Optional data structure for component-based messages
 * 
 * @example
 * ```typescript
 * // Simple text message
 * const textMessage: MessageEntity = {
 *   id: "msg-1",
 *   content: "Hello, world!",
 *   role: "user",
 *   type: "TEXT_MESSAGE"
 * };
 * 
 * // Component-based message (carousel)
 * const carouselMessage: MessageEntity = {
 *   id: "msg-2",
 *   content: "Choose an option:",
 *   role: "assistant",
 *   type: "CAROUSEL_MESSAGE",
 *   componentData: [
 *     { name: "Option 1", description: "First choice" },
 *     { name: "Option 2", description: "Second choice" }
 *   ]
 * };
 * ```
 */
export interface MessageEntity {
    content: string;
    role: string;
    id?: string;
    type?: MessageType;
    componentData?: any;
}

/**
 * Interface for server responses from the AG-UI backend
 * 
 * This interface defines the structure of streaming responses sent from the server
 * to the client during real-time message processing.
 * 
 * @interface MessageAgUiResponse
 * 
 * @property messageId - Unique identifier for the message being processed
 * @property delta - Partial content chunk for streaming text responses
 * @property type - Response type (e.g., "TEXT_MESSAGE_CONTENT", "COMPONENT_RENDER")
 * 
 * @example
 * ```typescript
 * // Streaming text response
 * const textResponse: MessageAgUiResponse = {
 *   messageId: "msg-1",
 *   delta: "Hello",
 *   type: "TEXT_MESSAGE_CONTENT"
 * };
 * 
 * // Component render response
 * const componentResponse: MessageAgUiResponse = {
 *   messageId: "msg-2",
 *   delta: "",
 *   type: "COMPONENT_RENDER"
 * };
 * ```
 */
export interface MessageAgUiResponse{
    messageId: string,
    delta: string,
    type: string
}