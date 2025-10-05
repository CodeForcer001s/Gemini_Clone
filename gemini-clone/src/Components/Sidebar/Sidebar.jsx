import React, { useContext, useState } from 'react';
import { assets } from "../../assets/assets";
import { Context } from '../../context/context';

const Sidebar = () => {

  // for extending and collapsing the sidebar
  const [extended, setExtended] = useState(false);
  const {onSent,prevPrompts,setRecentPrompt,newChat} = useContext(Context);


  // To load the prev prompts
  const loadPrompt = async(prompt)=>{
    // console.log(prompt);
    setRecentPrompt(prompt)
    // let response = await onSent(prompt);
    console.log(prompt);
    await onSent(prompt);
    // console.log(response);
  }

  return (
    <div className={`min-h-screen inline-flex flex-col justify-between bg-[#f0f4f9] dark:bg-[#303030] text-gray-800 dark:text-gray-300 py-6 px-4 transition-all duration-300 ease-in-out ${extended ? 'w-[250px]' : 'w-[80px]'} `}>
      {/* Now we shall have a sidebar div for top and bottom */}

      {/* Top */}
      <div className="transition-all duration-300">

        {/* The menu bar */}
        <div className=" block ml-[10px] cursor-pointer transform hover:scale-[1.05] transition-all duration-300 hover:text-[rgb(0,255,0)] hover:filter hover:drop-shadow-[0_0_4px_rgb(0,255,0)]">
          <img onClick={() => setExtended(prev => !prev)} className="sidebar-img" src={assets.menu_icon_1} alt="Menu Icon" />
        </div>

        {/* For creating new chats */}
        {extended?
        <div onClick={()=>newChat()} className={`fade-in-div mt-[50px] inline-flex items-center gap-2.5 py-2.5 px-3.5 bg-[#e6eaf1] dark:bg-[#444649] rounded-full text-sm text-gray-500 cursor-pointer hover:bg-[#444649] transform hover:scale-[1.05] transition-all duration-500 hover:text-[rgb(0,255,0)] hover:shadow-[0_0_25px_rgb(0,255,0)] ${extended ? 'opacity-100' : 'opacity-0'} transition-opacity ease-in-out `}>
          <img className="sidebar-img" src={assets.plus_icon} alt="Create Chat" />
          <p>Create Chats</p>
        </div>
        :
        <div className={` mt-[50px] inline-flex items-center gap-2.5 py-2.5 px-3.5 bg-[#e6eaf1] dark:bg-[#444649] rounded-full text-sm text-gray-500 cursor-pointer hover:bg-[#444649] transform hover:scale-[1.05] transition-all duration-300 hover:text-[rgb(0,255,0)] hover:shadow-[0_0_12px_rgb(0,255,0)] opacity-100 ease-in-out`}>
          <img onClick={() => setExtended(prev => !prev)} className="sidebar-img" src={assets.plus_icon} alt="Create Chat"/>
        </div>
        }

        {/* To showcase the recent chats if extended */}
        {extended ? <div className="flex flex-col transition-all duration-300 ease-in-out fade-in-div">
          <p className="mt-[30px] mb-[20px]">Recents</p>
{/* To dynamically add the prev prompts */}
          {prevPrompts.map((prompt,index)=>{
            return (
                <div onClick={()=>loadPrompt(prompt)} className="pl-2 flex items-start gap-2.5 py-0.5 pr-10 rounded-xl text-[#282828] cursor-pointer dark:text-white hover:bg-[#444649] fade-in-div">
                  <img className="pt-1 sidebar-img" src={assets.message_icon_1} alt="chats" />
                  <p className="pb-2">{prompt.slice(0,15)} ...</p>
                </div>
            )
          })}

          {/* The chats actually */}
        </div> : null}
      </div>

      {/* Bottom of sidebar */}
      <div className="flex flex-col">

        {/* Help box */}
        {extended ?
          <div className="fade-in-div bottom-item pl-2 mb-2 flex items-start gap-2.5 py-0.5 pr-10 rounded-xl text-[#282828] cursor-pointer dark:text-white hover:bg-[#444649]">
            <img  className="pt-1 sidebar-img" src={assets.question_icon} alt="Help Me" />
            {extended ? <p className="pb-2">Help</p> : null}
          </div>
          :
          <div className="bottom-item pl-2 mb-2 flex items-start gap-2.5 py-0.5 pr-10 rounded-xl text-[#282828] cursor-pointer dark:text-white hover:text-[rgb(0,255,0)] hover:filter hover:drop-shadow-[0_0_8px_rgb(0,255,0)]">
            <img onClick={() => setExtended(prev => !prev)}  className="pt-1 sidebar-img transform hover:scale-[1.5] transition-all duration-300" src={assets.question_icon} alt="Help Me" />
            {extended ? <p className="pb-2">Help</p> : null}
          </div>
        }

        {/* Activities box */}
        {extended ?
          <div className="fade-in-div bottom-item pl-2 mb-2 flex items-start gap-2.5 py-0.5 pr-10 rounded-xl text-[#282828] cursor-pointer dark:text-white hover:bg-[#444649]">
            <img className="pt-1 sidebar-img" src={assets.history_icon_1} alt="Help Me" />
            {extended ? <p className="pb-2">Activities</p> : null}
          </div>
          :
          <div className="bottom-item pl-2 mb-2 flex items-start gap-2.5 py-0.5 pr-10 rounded-xl text-[#282828] cursor-pointer dark:text-white hover:text-[rgb(0,255,0)] hover:filter hover:drop-shadow-[0_0_8px_rgb(0,255,0)]">
            <img onClick={() => setExtended(prev => !prev)} className="pt-1 sidebar-img transform hover:scale-[1.5] transition-all duration-300" src={assets.history_icon_1} alt="Help Me" />
            {extended ? <p className="pb-2">Activities</p> : null}
          </div>
        }

        {/* Settings box */}
        {extended ?
          <div className="fade-in-div bottom-item pl-2 mb-2 flex items-start gap-2.5 py-0.5 pr-10 rounded-xl text-[#282828] cursor-pointer dark:text-white hover:bg-[#444649]">
            <img className="pt-1 sidebar-img" src={assets.setting_icon} alt="Help Me" />
            {extended ? <p className="pb-2">Create Chats</p> : null}
          </div>
          :
          <div className="bottom-item pl-2 mb-2 flex items-start gap-2.5 py-0.5 pr-10 rounded-xl text-[#282828] cursor-pointer dark:text-white">
            <img onClick={() => setExtended(prev => !prev)} className="pt-1 sidebar-img transform hover:scale-[1.5] transition-all duration-300 hover:text-[rgb(0,255,0)] hover:filter hover:drop-shadow-[0_0_8px_rgb(0,255,0)]" src={assets.setting_icon} alt="Help Me" />
            {extended ? <p className="pb-2">Create Chats</p> : null}
          </div>
        }

      </div>
    </div>
  );
};

export default Sidebar;
