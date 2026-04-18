import React, { useEffect, useState, useRef } from 'react'
import { useAppContext } from '../context/AppContext'
import { assets } from '../assets/assets'
import Message from './Message'

const ChatBox = () => {
  const containerRef = useRef(null)

  const { selectedChat, theme, sendMessage } = useAppContext()
  const [prompt, setPrompt] = useState('')
  const [mode, setMode] = useState('text')
  const [isPublished, setIsPublished] = useState(false)
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  // Handle form submission
  const onSubmit = async (e) => {
    e.preventDefault();
    
    if (!prompt.trim() || loading || !selectedChat) return;
    
    setLoading(true);
    
    try {
        await sendMessage(
            selectedChat._id, 
            prompt, 
            mode,  // 'text' or 'image'
            isPublished
        );
        setPrompt('');
    } catch (error) {
        console.error('Error sending message:', error);
        const errorMsg = error.response?.data?.message || 'Failed to send message. Please try again.';
        alert(errorMsg);
    } finally {
        setLoading(false);
    }
};

  // Update messages when selected chat changes
  useEffect(() => {
    if (selectedChat) {
      setMessages(selectedChat.messages || [])
    }
  }, [selectedChat])

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      })
    }
  }, [messages])

  // Handle Enter key to submit (with Shift+Enter for new line)
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onSubmit(e)
    }
  }

  return (
    <div className='flex-1 flex flex-col justify-between m-5 md:m-10 xl:mx-30 max-md:mt-14 2xl:pr-40'>
      
      {/* Chat Messages */}
      <div ref={containerRef} className='flex-1 mb-5 overflow-y-auto'>
        {messages.length === 0 && (
          <div className='h-full flex flex-col items-center justify-center gap-2 text-primary'>
            <img 
              src={theme === 'dark' ? assets.logo_full : assets.logo_full_dark} 
              alt='S-GPT Logo' 
              className='w-full max-w-56 sm:max-w-68'
            />
            <p className='mt-5 text-4xl sm:text-5xl text-center text-gray-400 dark:text-white'>
              Ask me anything.
            </p>
            <p className='text-sm text-gray-400 dark:text-gray-500 mt-2'>
              Start a new conversation by typing your first message
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <Message key={index} message={message} />
        ))}
        
        {/* Three dots loading animation */}
        {loading && (
          <div className='loader flex items-center gap-1.5 mt-2'>
            <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>
            <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>
            <div className='w-1.5 h-1.5 rounded-full bg-gray-500 dark:bg-white animate-bounce'></div>
          </div>
        )}
      </div>

      {/* Publish to Community checkbox (only for image generation) */}
      {mode === 'image' && (
        <label className='inline-flex items-center gap-2 mb-3 text-sm mx-auto'>
          <p className='text-sm'>Publish Generated Image to Community</p>
          <input 
            type='checkbox' 
            className='cursor-pointer w-4 h-4' 
            checked={isPublished} 
            onChange={(e) => setIsPublished(e.target.checked)}
          />
        </label>
      )}

      {/* Prompt Input Box */}
      <form onSubmit={onSubmit} className='bg-primary/20 dark:bg-[#583C79]/30 border border-primary dark:border-[#80609F]/30 rounded-full w-full max-w-2xl p-3 pl-4 mx-auto flex gap-4 items-center'>
        <select 
          onChange={(e) => setMode(e.target.value)} 
          value={mode} 
          className='text-sm pl-3 pr-2 outline-none bg-transparent cursor-pointer'
        >
          <option className='dark:bg-[#242124]' value='text'>💬 Text</option>
          <option className='dark:bg-[#242124]' value='image'>🎨 Image</option>
        </select>
        
        <input 
          onChange={(e) => setPrompt(e.target.value)} 
          onKeyDown={handleKeyDown}
          value={prompt} 
          type='text' 
          placeholder={mode === 'text' ? 'Type your prompt here ...' : 'Describe the image you want to generate ...'} 
          className='flex-1 w-full text-sm outline-none bg-transparent'
          disabled={loading}
          autoFocus
        />
        
        <button 
          type='submit' 
          disabled={loading || !prompt.trim()}
          className='disabled:opacity-50 transition-opacity'
        >
          <img 
            src={loading ? assets.stop_icon : assets.send_icon} 
            className='w-8 cursor-pointer' 
            alt={loading ? 'Stop' : 'Send'}
          />
        </button>
      </form>
    </div>
  )
}

export default ChatBox