import React, { useContext } from 'react'
import { assets } from "../../assets/assets";
import { Context } from '../../context/context';

const Main = () => {
    // To get stuff from the user

    const {onSent,recentPrompt,showResult,loading,resultData,setInput,input} = useContext(Context)


    // To help searchbar submit on clicking enter
    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
          // Submit the form when Enter is pressed
        //   console.log(prompt);
          onSent(input);
          setInput("");
        }
      };



  return (
    // the main jsx overall cover
    <div className="flex-1 min-h-screen pb-[15vh] relative bg-[#1E1E1E]">


        {/* Navbar --> This is prolly where i'll integrate clerk later on*/}
      <div className="flex items-center justify-between text-[22px] p-[20px] text-[#585858] dark:text-white">
        <p>Gemini</p>
        {/* The image of user */}
        <img className="w-[40px] rounded-full"src={assets.user_icon} alt="the user's icon"/>
      </div>
        {/* Navbar Ends */}





        {/* The result is present or not??? */}

        {!showResult?
        <>
        {/* This showResult if true then oppo false will be taken */}
            {/* my-[50px] text-[56px] p-[20px] text-transparent bg-clip-text bg-gradient-to-r from-[#00ffaa] to-purple-500 font-bold My Custom Gold plating*/}
        {/*  my-[50px] text-[56px] p-[20px] bg-gradient-to-r from-[#4B90FF] to-[#FF5546] text-transparent bg-clip-text font-bold  --> Actual Gemini */}


        {/* The main container below that navbar */}
        <div className="w-full max-w-[900px] mx-auto">
            {/* The greeting container, here in para i can replace that greetings name with auth user name*/}
            {/* Using gradient Coloring */}
            <div className="my-[50px] text-[56px] p-[20px] bg-gradient-to-r from-[#4B90FF] to-[#FF5546] text-transparent bg-clip-text font-bold">
                <p><span className=" ">Hello, Dev</span></p>
                <p>How can I help you Today?</p>
            </div>

            {/* Cards --ofc applicable to all of them*/}
            <div className="grid grid-cols-[repeat(auto-fill,_minmax(180px,_1fr))] gap-[15px] p-[20px]">

                {/* the individual card NUMBER 1*/}
                <div className="individual_card">
                    <p>Suggest beautiful places to see on an upcoming road trip</p>
                    <img className="glass_image" src={assets.compass_icon} alt=""/>
                </div>

                {/* the individual card  NUMBER 2*/}
                <div className="individual_card">
                    <p>Briefly Summarize this concept: Urban Planning</p>
                    <img className="glass_image"  src={assets.bulb_icon} alt=""/>
                </div>

                {/* the individual card NUMBER 3*/}
                <div className="individual_card">
                    <p>BrainStorm Team Bonding activites for our work retreat</p>
                    <img className="glass_image"  src={assets.message_icon} alt=""/>
                </div>

                {/* the individual card NUMBER 4*/}
                <div className="individual_card ">
                    <p>Improve the readability of the following code</p>
                    <img className="glass_image"  src={assets.code_icon} alt=""/>
                </div>
            </div>
        </div>
        </>:
        // This is where we are going to display the output.... [result div]
        <div className="px-[5%] max-h-[70vh] overflow-y-scroll hide-scrollbar">
            {/* the image/icon  for RESULT TITLE*/}
            <div className='my-[40px] flex items-center gap-[20px]'>
                <img className="w-[40px] rounded-full" src={assets.user_icon} alt="User-icon"/>
                <p className='text-white'>{recentPrompt}</p>
            </div>

            {/* Result data */}
            <div className='flex items-start gap-[20px]'>
                <img className="w-[40px] rounded-full"src={assets.gemini_icon} alt=''/>
                {loading?
                // the loader as reponse not generated yet
                <div className="w-full flex flex-col gap-[10px]">
                    <hr className='hrtag' />
                    <hr className='hrtag' />
                    <hr className='hrtag' />
                </div>
                :
                <>
                {/* before we generate this we can set the loader */}
                {/* The paragraph tag and output is displayed here from the gemini API */}
                <p dangerouslySetInnerHTML={{__html:resultData}} 
                className='text-[17px] font-light leading-[1.8] text-gray-400'
                ></p>
                </>
            }
            </div>

        </div>
        
        }

        

        {/* the (main bottom) below the cards jargon */}
<div className="absolute left-1/2 transform -translate-x-1/2 bottom-0 w-full max-w-[900px] px-5 mx-auto sm:gap-1">
    {/* the search box */}
    <div className="sm:p-2 sm:px-2.5 flex items-center justify-between gap-5 bg-[rgba(0,0,0,0.5)] py-2.5 px-5 rounded-full">
        
        {/* Input tag */}
        <input
            onChange={(e) => setInput(e.target.value)}
            value={input}
            onKeyDown={handleKeyDown}
            className="sm:flex-none sm:w-[150px] flex-1 bg-transparent border-0 outline-0 p-[8px] text-[18px] text-white placeholder:text-white"
            type="text"
            placeholder="Ask Gemini Anything"
        />
        
        {/* the images */}
        <div className="flex gap-4">
            {/* Hide these images on small screens */}
            <img
                className="sm:hidden sm:w-[20px] search_img"
                src={assets.gallery_icon}
                alt=""
            />
            <img
                className="sm:hidden sm:w-[20px] search_img"
                src={assets.mic_icon}
                alt=""
            />
            
            {/* Keep the "run" button visible on all screens */}
            <img
                onClick={onSent}
                className="sm:w-[20px] search_img"
                src={assets.send_icon}
                alt=""
            />
        </div>
    </div>
    
    {/* A forewarning --> Bottom Info */}
    <p className="text-center text-transparent bg-gradient-to-r from-[#4B90FF] to-[#FF5546] bg-clip-text text-sm mt-3 font-semibold">
        Gemini may display incorrect info, including about the people, so double check your own facts first.
    </p>
</div>

    </div>
  )
}

export default Main
