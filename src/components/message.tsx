import type { FC } from "react";
import type { MessageEntity, MessageType } from "../models/message-entity";
import type { OptionValue } from "../models/options";

/**
 * Message component for displaying individual chat messages with Facebook-style design
 * 
 * Features:
 * - Facebook blue background (#1877F2) with white text
 * - Asymmetric rounded corners for chat bubble appearance
 * - Hover effects and animations
 * - Role-based alignment (user messages on right, others on left)
 * - Timestamp display
 * 
 * @param props - MessageEntity containing message data
 * @returns JSX element displaying a styled message bubble
 * 
 * @example
 * ```tsx
 * <Message 
 *   id="msg-1"
 *   content="Hello world!"
 *   role="user"
 *   type="TEXT_MESSAGE"
 * />
 * ```
 */
const Message: FC<MessageEntity> = (props) => {
    const isUser = props.role === "user";
    
    return (
        <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} text-white mb-6 animate-fade-in`}>
            <div className={`max-w-xs lg:max-w-md px-5 py-3 shadow-lg transform transition-all duration-200 hover:scale-105 rounded-[3px] p-[10px] bg-[#1877F2] text-white ${
                isUser 
                    ? 'rounded-2xl rounded-br-md shadow-blue-200' 
                    : 'rounded-2xl rounded-bl-md shadow-gray-200'
            }`}>
                <div className="font-semibold text-xs mb-2 text-white">
                    {props.role}
                </div>
                <div className="text-sm leading-relaxed rounded-[3px] p-[10px] text-white">{props.content}</div>
                <div className="text-xs mt-2 ">
                    {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                </div>
            </div>
        </div>
    );
};

/**
 * Generic type that combines component props with an onClick handler
 * 
 * @template T - The base component props type
 * @template U - The type parameter for the onClick callback
 * 
 * @example
 * ```typescript
 * type ButtonProps = OnClickAndProps<{text: string}, string>;
 * // Results in: {text: string} & {onClick: (it: string | undefined) => void}
 * ```
 */
type OnClickAndProps<T, U> = T & {onClick: (it: U | undefined)=> void};

/**
 * OptionCard component for displaying individual options in a carousel
 * 
 * Features:
 * - White background with shadow
 * - Hover effect (gray background)
 * - Clickable with cursor pointer
 * - Displays option name and description
 * 
 * @param props - OptionValue data plus onClick handler
 * @param props.name - The option title/name
 * @param props.description - Detailed description of the option
 * @param props.onClick - Click handler function
 * 
 * @example
 * ```tsx
 * <OptionCard 
 *   name="Option 1"
 *   description="This is the first option"
 *   onClick={(option) => console.log('Clicked:', option)}
 * />
 * ```
 */
const OptionCard : FC<OnClickAndProps<OptionValue, OptionValue>> = ({name, description, onClick}) => {
    return (
        <div className="bg-white p-4 rounded-lg shadow-md cursor-pointer hover:bg-gray-50 transition-colors" onClick={()=> onClick(undefined)}>
            <h3 className="font-bold">{name}</h3>
            <p>{description}</p>
        </div>
    );
};

/**
 * Carousel component for displaying a horizontal list of options
 * 
 * Renders multiple OptionCard components in a row, each with their own click handler.
 * The options data is extracted from the message's componentData property.
 * 
 * @param props - MessageEntity containing carousel data plus onClick handler
 * @param props.componentData - Array of OptionValue objects to display
 * @param props.onClick - Click handler called when any option is clicked
 * 
 * @example
 * ```tsx
 * <Carrousel 
 *   componentData={[
 *     {name: "Option 1", description: "First option"},
 *     {name: "Option 2", description: "Second option"}
 *   ]}
 *   onClick={(option) => handleOptionSelect(option)}
 * />
 * ```
 */
const Carrousel : FC<OnClickAndProps<MessageEntity, OptionValue>> = (props) => {
    const options: OptionValue[] = props.componentData as OptionValue[];
    return (
           options.map(it=> <OptionCard {...it} key={it.name} onClick={()=> props.onClick(it)} />)
    );
};

/**
 * Registry mapping message types to their corresponding React components
 * 
 * This registry enables dynamic component rendering based on message type.
 * New message types can be added by extending this object.
 * 
 * @example
 * ```typescript
 * // Adding a new component type
 * componentRegistry["NEW_TYPE"] = NewComponent;
 * ```
 */
const componentRegistry: Record<MessageType, FC<OnClickAndProps<MessageEntity, OptionValue>>> = {
    "CAROUSEL_MESSAGE": Carrousel,
    "TEXT_MESSAGE": Message
};

/**
 * Main MessageComponent that dynamically renders the appropriate component
 * based on the message type
 * 
 * This component acts as a factory/router that:
 * 1. Looks up the correct component from the registry
 * 2. Renders an error message if the type is unknown
 * 3. Passes all props through to the selected component
 * 
 * @param props - MessageEntity data plus onClick handler
 * @param props.type - The message type that determines which component to render
 * @param props.onClick - Click handler passed through to child components
 * 
 * @returns The appropriate message component or an error message
 * 
 * @example
 * ```tsx
 * // Renders a text message
 * <MessageComponent 
 *   type="TEXT_MESSAGE"
 *   content="Hello!"
 *   role="assistant"
 *   onClick={handleClick}
 * />
 * 
 * // Renders a carousel
 * <MessageComponent 
 *   type="CAROUSEL_MESSAGE"
 *   componentData={[...options]}
 *   role="assistant"
 *   onClick={handleOptionClick}
 * />
 * ```
 */
const MessageComponent : FC<OnClickAndProps<MessageEntity, OptionValue>> = (props) => {

     const Component = componentRegistry[props.type as MessageType];

     if(!Component){
        return (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                Unknown component type: {props.type}
            </div> 
        );
     }

    return <Component {...props} />;
};

export default MessageComponent;
