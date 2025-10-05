import { createContext, useState } from "react";
import run from "../config/gemini.js";

export const Context = createContext();

const ContextProvider = (props) => {
  // Initial state declarations
  const [input, setInput] = useState(""); // Save the typed input data
  const [recentPrompt, setRecentPrompt] = useState(""); // Current prompt being worked on
  const [prevPrompts, setPrevPrompts] = useState([]); // List of previous prompts
  const [showResult, setShowResult] = useState(false); // Whether to show results or not
  const [loading, setLoading] = useState(false); // Loading state
  const [resultData, setResultData] = useState(""); // Results to be displayed
  const [isTyping, setIsTyping] = useState(false); // Track if user is typing a new input

  const newChat = () => {
    setLoading(false);
    setShowResult(false)
  }

  // Delay function for creating typing effect
  const delayPara = (index, nextWord) => {
    setTimeout(() => {
      setResultData((prev) => prev + nextWord);
    }, 75 * index);
  };

  // Function to handle sending input (whether new or previous)
  const onSent = async (input) => {
    if (!input.trim()) return; // Do nothing if input is empty

    setResultData(""); // Clear previous result data
    setLoading(true); // Set loading state
    setShowResult(true); // Display results

    let response = "";

    console.log("Input received:", input); // Log the input

    try {
      // Get response from external API (your `run` function)
      response = await run(input);

      // Check if this is the first input and add to `prevPrompts` if needed
      if (!prevPrompts.includes(input)) {
        setPrevPrompts((prev) => [...prev, input]); // Add to previous prompts
        setRecentPrompt(input); // Update recent prompt
      }

      console.log("Prev Prompts:", prevPrompts); // Log the list of previous prompts
    } catch (error) {
      response = "Error occurred while processing the request";
      console.error("Error:", error);
    }

    // Process the response to format bold text and line breaks
    let responseArray = response.split("**");
    let newResponse = "";

    responseArray.forEach((item, index) => {
      if (index % 2 === 0) {
        newResponse += item;
      } else {
        newResponse += `<br><b>${item}</b>`;
      }
    });

    // Further split the response to handle line breaks
    let newResponse2 = newResponse.split("*").join("</br>");
    let newResponseArray = newResponse2.split(" ");

    // Clean up undefined words from the response
    newResponseArray = newResponseArray.map((word, index) =>
      index === 0 && word.startsWith("undefined") ? word.replace(/^undefined/, "") : word
    );

    // Create the typing effect
    for (let i = 0; i < newResponseArray.length; i++) {
      const nextWord = newResponseArray[i];
      delayPara(i, nextWord + " ");
    }

    setLoading(false); // Stop loading
    setInput(""); // Clear input after sending
    setIsTyping(true); // Mark that user is typing a new input
  };

  // Function to handle clicking on previous prompt from sidebar
  const handleRecentPromptClick = (prompt) => {
    setInput(prompt); // Set the input to the clicked prompt
    setIsTyping(false); // Mark that the input is not from typing (it's from clicking a recent chat)
    onSent(prompt); // Trigger the response generation for the selected prompt
  };

  const contextValue = {
    prevPrompts, // List of previous prompts
    setPrevPrompts, // Function to set the previous prompts
    onSent, // Function to handle submitting input
    setRecentPrompt, // Function to set the recent prompt
    recentPrompt, // The most recent prompt
    showResult, // Whether to show results
    loading, // Loading state
    resultData, // The response from the API
    input, // Current input field value
    setInput, // Function to set input value
    handleRecentPromptClick, // Function to handle clicking on a previous prompt
    newChat, //to display new chat
  };

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;
