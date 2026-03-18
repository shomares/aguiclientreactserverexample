import { useState, type FC } from "react";
import useAgUiClient from "../hooks/ag-ui-client";
import MessageComponent from "./message";
import type { OptionValue } from "../models/options";



/**
 * Props for the TextBox component
 */
type TextBoxProps = {
    /** Callback function triggered when message text changes */
    onSendMessageHandler: (message: string) => void;
    /** Current message text to display in the input */
    message: string;
}

/**
 * TextBox component for message input
 * 
 * Provides a controlled input field for typing messages.
 * Updates parent component on every keystroke.
 * 
 * @param props - TextBox props including change handler and current message
 * @returns JSX input element for message entry
 */
const TextBox: FC<TextBoxProps> = ({onSendMessageHandler, message}) => {
    
    /**
     * Handles input change events
     * 
     * @param e - React change event from the input field
     */
    const onSetMessage = (e: React.ChangeEvent<HTMLInputElement>)=>{
        onSendMessageHandler(e.target.value);
    }

    return (
        <input 
            type="text" 
            value={message} 
            onChange={onSetMessage}
            placeholder="Type your message..."
            className="flex-1 px-5 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 text-gray-700"
        />
    )
}

/**
 * Main Chat component providing a complete chat interface
 * 
 * This component manages:
 * - Connection to the AG UI client via custom hook
 * - Message history display
 * - Message input and sending functionality
 * - Form submission handling
 * 
 * @returns JSX element containing the complete chat interface
 */
const Chat: FC=()=> {
    // Initialize the AG UI client hook with server URL from environment variables
    const {
        messages,   // Array of all messages in the conversation
        sendMessage // Function to send new messages to the server
    } = useAgUiClient({
        eventSourceUrl: import.meta.env.VITE_API_URL || "http://localhost:5170"
    });

    // State for managing the current message being typed
    const [currentMessage, setCurrentMessage] = useState("");

    /**
     * Handles form submission to send a message
     * 
     * Prevents default form behavior, clears the input,
     * and sends the message to the server.
     * 
     * @param event - Form submission event
     */
    const onSendMessage = async(event: React.SubmitEvent<HTMLFormElement>)=> {
        event.preventDefault();
        setCurrentMessage(""); // Reset textbox after sending
        await sendMessage({
             id : crypto.randomUUID(),
            content: currentMessage,
            role: "user",
            type: "TEXT_MESSAGE"
        });
    }

    const onSelectedMessage = async (option: OptionValue | undefined)=> {
        console.log("Selected message:", JSON.stringify(option));

          await sendMessage({
             id : crypto.randomUUID(),
            content: "I'll have " + option?.name,
            role: "user",
            type: "TEXT_MESSAGE"
        });
    }

    return (
        <div className="max-w-2xl mx-auto p-6 h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-4 rounded-t-2xl shadow-lg">
                <h2 className="text-xl font-bold text-center">AI Chat Assistant</h2>
                <p className="text-center text-blue-100 text-sm mt-1">Always here to help</p>
            </div>

            {/* Message history display */}
            <div className="flex-1 overflow-y-auto mb-6 p-6 bg-white shadow-inner">
                {messages.length === 0 ? (
                    <div className="flex items-center justify-center h-full text-gray-400">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                </svg>
                            </div>
                            <p className="text-lg font-medium">Start a conversation</p>
                            <p className="text-sm mt-2">Type a message below to begin</p>
                        </div>
                    </div>
                ) : (
                    messages.map((message) => (
                        <MessageComponent key={message.id} {...message} onClick={it=> onSelectedMessage(it)} />
                    ))
                )}
            </div>

            {/* Message input form */}
            <form onSubmit={onSendMessage} className="flex gap-3 p-4 bg-white rounded-2xl shadow-lg border border-gray-100">
                <TextBox 
                    onSendMessageHandler={setCurrentMessage} 
                    message={currentMessage} 
                />
                <button 
                    type="submit"
                    className="w-14 h-14 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-full hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50 transition-all duration-200 flex items-center justify-center text-sm font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95"
                >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                    </svg>
                </button>
            </form>
        </div>
    );
}

export default Chat;