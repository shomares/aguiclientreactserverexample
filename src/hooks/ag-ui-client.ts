import { useState } from "react";
import type { MessageEntity } from "../models/message-entity";

/**
 * Configuration props for the useAgUiClient hook
 */
interface UseAgUiClientProps {
    /** URL of the event source server for streaming responses */
    eventSourceUrl: string;
}

const tryParse = (str: string) => {
    try {
        return JSON.parse(str);
    } catch (e) {
        return null;
    }
}

/**
 * Custom hook for managing AG UI client communication with streaming server
 * 
 * This hook handles:
 * - Sending messages to the server
 * - Processing Server-Sent Events (SSE) responses
 * 
 * @param props - Configuration object containing the event source URL
 * @returns Object containing messages array and sendMessage function
 */
const useAgUiClient = (props: UseAgUiClientProps) => {
    /** State storing all messages in the conversation */
    const [messages, setMessages] = useState<MessageEntity[]>([]);

    /**
     * Sends a message to the server and processes the streaming response
     * 
     * @param message - The message entity to send to the server
     * @returns Promise that resolves when the message is sent and streaming is complete
     */
    const sendMessage = async (message: MessageEntity) => {

        // Send the message to the server via POST request
        let messagesCopy = [...messages, message];

        setMessages(prev=> [...prev, message]);

        const response = await fetch(props.eventSourceUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                messages: [
                    ...messages,
                    message
                ]
            })
        });

        // Get the response body reader for streaming Server-Sent Events (SSE)
        const reader = response.body?.getReader();
        
        // Exit early if no reader is available
        if(!reader){
            return;
        }
        
        // Set up text decoder to process the streaming data
        const decoder = new TextDecoder();

        let messageToSend: MessageEntity = {
                    content: '',
                    role : 'assistant',
                    id : crypto.randomUUID()
                };
        
        // Process the streaming response
        while(true){
            const { done, value } = await reader.read();
            
            // Exit the loop when streaming is complete
            if(done){
                break;
            }
            
            // Decode the current chunk of data from the stream
            const chunk = decoder.decode(value);
            
            // Parse Server-Sent Events (SSE) data format
            const lines = chunk.split('\n');
            
            for (const line of lines) {
                // Skip lines that don't contain SSE data
                if(!line.startsWith("data: ")){
                    continue;
                }
                
                // Extract the actual data payload from SSE format
                const data = line.slice(6);
                
                // Skip empty data lines
                if(!data.trim()){
                    continue;
                }

          
                
                try {
                    // Parse the JSON response from the server
                    const parsedData = JSON.parse(data);

                    if(parsedData.type === "TEXT_MESSAGE_START"){
                        messageToSend = {
                            content: '',
                            role : 'assistant',
                            id : crypto.randomUUID(),
                            type : 'TEXT_MESSAGE'
                        };
                    }

                    if(parsedData.type === "TEXT_MESSAGE_CONTENT"){

                        for(let index=0; index<parsedData.delta.length; index++){
                            if(parsedData.delta[index] === "\n"){
                                messagesCopy.push(messageToSend);
                                setMessages(messagesCopy)
                                messageToSend = {
                                    content: '',
                                    role : 'assistant',
                                    id : crypto.randomUUID(), 
                                    type : 'TEXT_MESSAGE'
                                };
                            }
                            else{
                                messageToSend.content += parsedData.delta[index];
                            }
                        }
                    }

                  
                    if(parsedData.type === "RUN_FINISHED"){

                        const parsed = tryParse(messageToSend.content);

                        if(parsed && parsed.type === "CAROUSEL_MESSAGE"){
                            messageToSend = {
                                componentData: parsed.data,
                                role : 'assistant',
                                id : crypto.randomUUID(),
                                type : 'CAROUSEL_MESSAGE',
                                content : ''
                            };
                        }


                       messagesCopy.push(messageToSend);
                       setMessages(messagesCopy)
                    }


                    
                    // Add the parsed message to the conversation
                    
                    
                } catch (e) {
                    // Log any parsing errors for debugging
                    console.log('Raw data:', data);
                }
            }
        };

    };

    /**
     * Return the hook's public API
     */
    return {
        /** Array of all messages in the conversation */
        messages,
        /** Function to send a new message to the server */
        sendMessage
    };
};

export default useAgUiClient;