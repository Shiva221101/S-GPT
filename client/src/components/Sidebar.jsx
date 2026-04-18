import React, { useState } from 'react'
import { useAppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import moment from 'moment'
import api from '../config/api'  // Add this import

const Sidebar = ({ isMenuOpen, setIsMenuOpen }) => {
    const { chats, setSelectedChat, theme, setTheme, user, navigate, createNewChat, deleteChat } = useAppContext();
    const [search, setSearch] = useState('');

    // Add this function to fetch full chat details including messages
    const handleChatClick = async (chat) => {
        try {
            // Fetch full chat details with messages from the backend
            const response = await api.get(`/chats/${chat._id}`);
            if (response.data.success) {
                setSelectedChat(response.data.chat);
                navigate('/chatbox');
                setIsMenuOpen(false);
            } else {
                // Fallback to basic chat data if fetch fails
                setSelectedChat(chat);
                navigate('/chatbox');
                setIsMenuOpen(false);
            }
        } catch (error) {
            console.error('Error fetching chat details:', error);
            // Fallback to basic chat data
            setSelectedChat(chat);
            navigate('/chatbox');
            setIsMenuOpen(false);
        }
    };

    return (
        <div className={`flex flex-col h-screen min-w-72 p-5 dark:bg-gradient-to-b from-[#242124]/30 to-[#000000]/30 border-r border-[#80609F]/30 backdrop-blur-3xl transition-all duration-500 max-md:absolute left-0 z-1 ${!isMenuOpen && 'max-md:-translate-x-full'}`}>
            
            {/* New Chat Button */}
            <button 
                onClick={createNewChat}
                className='flex justify-center items-center w-full py-2 mt-10 text-white bg-gradient-to-r from-[#121453] to-[#231cf6] text-sm rounded-md cursor-pointer hover:opacity-90 transition-opacity'>
                <span className='mr-2 text-xl'>+</span> New Chat
            </button>
            
            {/* Search Conversations */}
            <div className='flex items-center gap-2 p-3 mt-4 border border-gray-400 dark:border-white/20 rounded-md'>
                <img src={assets.search_icon} className='w-4 not-dark:invert' alt="" />
                <input 
                    onChange={(e) => setSearch(e.target.value)} 
                    value={search} 
                    type="text" 
                    placeholder='Search conversations' 
                    className='text-xs placeholder:text-gray-400 outline-none bg-transparent w-full dark:text-white'
                />
            </div>
            
            {/* Recent Chats Header */}
            {chats && chats.length > 0 && <p className='mt-4 text-sm text-gray-600 dark:text-gray-400'>Recent Chats</p>}
            
            {/* Recent Chats List */}
            <div className='flex-1 overflow-y-auto mt-3 text-sm space-y-3'>
                {chats && chats
                    .filter((chat) => {
                        if (!chat) return false;
                        const searchTerm = search.toLowerCase();
                        if (chat.messages && chat.messages.length > 0 && chat.messages[0]?.content) {
                            return chat.messages[0].content.toLowerCase().includes(searchTerm);
                        }
                        return chat.name?.toLowerCase().includes(searchTerm) || false;
                    })
                    .map((chat) => (
                        <div 
                            onClick={() => handleChatClick(chat)}  // CHANGED: Use handleChatClick instead of direct setSelectedChat
                            key={chat._id} 
                            className='p-2 px-4 dark:bg-[#57317C]/10 border border-gray-300 dark:border-[#80609F]/15 rounded-md cursor-pointer flex justify-between group hover:bg-gray-50 dark:hover:bg-[#57317C]/20 transition-colors'
                        >
                            <div className='flex-1'>
                                <p className='truncate w-full text-sm dark:text-white'>  {/* ADDED: dark:text-white */}
                                    {chat.messages && chat.messages.length > 0 
                                        ? (chat.messages[0].content?.slice(0, 32) || 'New Chat')
                                        : (chat.name || 'New Chat')}
                                </p>
                                <p className='text-xs text-gray-500 dark:text-[#B1A6C0]'>
                                    {moment(chat.updatedAt).fromNow()}
                                </p>
                            </div>
                            <img 
                                src={assets.bin_icon} 
                                className='hidden group-hover:block w-4 cursor-pointer not-dark:invert' 
                                alt="Delete chat"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (deleteChat) deleteChat(chat._id);
                                }}
                            />
                        </div>
                    ))
                }
            </div>
              
            {/* Bottom Menu Section */}
            <div className='mt-2 space-y-1'>
                {/* About Me */}
                <div 
                    onClick={() => {navigate('/about'); setIsMenuOpen(false)}} 
                    className='flex items-center gap-2 p-3 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-103 transition-all'
                >
                    <img src={assets.about_icon} className='w-4.5 dark:invert' alt="" />
                    <div className='flex flex-col text-sm'>
                        <p className='dark:text-white'>About Me</p>  {/* ADDED: dark:text-white */}
                    </div>
                </div>

                {/* Community Images */}
                <div 
                    onClick={() => {navigate('/community'); setIsMenuOpen(false)}} 
                    className='flex items-center gap-2 p-3 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-103 transition-all'
                >
                    <img src={assets.gallery_icon} className='w-4.5 not-dark:invert' alt="" />
                    <div className='flex flex-col text-sm'>
                        <p className='dark:text-white'>Community Images</p>  {/* ADDED: dark:text-white */}
                    </div>
                </div>

                {/* Credits Purchase */}
                <div 
                    onClick={() => {navigate('/credits'); setIsMenuOpen(false)}} 
                    className='flex items-center gap-2 p-3 border border-gray-300 dark:border-white/15 rounded-md cursor-pointer hover:scale-103 transition-all'
                >
                    <img src={assets.diamond_icon} className='w-4.5 dark:invert' alt="" />
                    <div className='flex flex-col text-sm'>
                        <p className='dark:text-white'>Credits : {user?.credits ?? 200}</p>  {/* CHANGED: dark:text-white */}
                        <p className='text-xs text-gray-400 dark:text-gray-400'>Purchase credits to use S-GPT</p>
                    </div>
                </div>
            </div>

            {/* Dark Mode Toggle */}
            <div className='flex items-center justify-between gap-2 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md'>
                <img src={assets.theme_icon} className='w-4 not-dark:invert' alt='' />
                <div className='flex item-center gap-2 text-sm'>
                    <p className='dark:text-white'>Dark Mode</p>  {/* ADDED: dark:text-white */}
                </div>
                <label className='relative inline-flex cursor-pointer'>
                    <input 
                        type="checkbox" 
                        className="sr-only peer" 
                        checked={theme === 'dark'} 
                        onChange={(e) => setTheme(e.target.checked ? 'dark' : 'light')}
                    />
                    <div className='w-9 h-5 bg-gray-400 rounded-full peer-checked:bg-blue-600 transition-all'></div>
                    <span className='absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform peer-checked:translate-x-4'></span>
                </label>
            </div>
            
            {/* User Account */}
            <div 
                onClick={() => {navigate('/login')}} 
                className='flex items-center gap-3 p-3 mt-4 border border-gray-300 dark:border-white/15 rounded-md group cursor-pointer hover:bg-gray-50 dark:hover:bg-[#57317C]/10 transition-colors'
            >
                <img src={assets.user_icon} className='w-7 rounded-full' alt="" />
                <p className='flex-1 text-sm dark:text-white truncate'>  {/* CHANGED: dark:text-white instead of dark:text-primary */}
                    {user ? user.name : 'Login your account'}
                </p>
                {user && <img src={assets.logout_icon} className='h-5 cursor-pointer hidden not-dark:invert group-hover:block' />}
            </div>

            <img 
                onClick={()=> setIsMenuOpen(false)} 
                src={assets.close_icon} 
                className='absolute top-3 right-3 w-5 h-5 cursor-pointer md:hidden not-dark:invert' 
                alt="Close Sidebar" 
            />
        </div>
    );
};

export default Sidebar;