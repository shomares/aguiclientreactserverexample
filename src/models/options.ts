/**
 * Interface defining the structure of an option value used in carousel components
 * 
 * This interface represents individual selectable options that can be displayed
 * in carousel or list components within the AG-UI system. Each option contains
 * a display name and descriptive text.
 * 
 * @interface OptionValue
 * 
 * @property name - The display name/title of the option (used as unique identifier)
 * @property description - Detailed description explaining what the option does
 * 
 * @example
 * ```typescript
 * // Basic option
 * const basicOption: OptionValue = {
 *   name: "Send Email",
 *   description: "Compose and send an email to the specified recipient"
 * };
 * 
 * // Array of options for carousel
 * const options: OptionValue[] = [
 *   {
 *     name: "Create Document",
 *     description: "Generate a new document with selected template"
 *   },
 *   {
 *     name: "Upload File",
 *     description: "Upload a file from your device to the system"
 *   },
 *   {
 *     name: "Schedule Meeting",
 *     description: "Set up a new meeting with participants and time slots"
 *   }
 * ];
 * 
 * // Usage in carousel component
 * <Carousel 
 *   componentData={options}
 *   onClick={(option) => handleOptionSelect(option)}
 * />
 * ```
 */
export interface OptionValue {
    name: string;
    description: string
}