import React from 'react'

const About = () => {
  return (
    <div className='p-6 pt-12 xl:px-12 2xl:px-20 w-full mx-auto h-full overflow-y-scroll flex flex-col'>
      <div className="flex-grow">
        <h2 className='text-center text-4xl font-semibold mb-6 text-gray-800'>About S-GPT</h2>
        <p className='text-center text-xl mb-4'>
          <span className='text-xl font-semibold'>S-GPT (Smart Generative Pre-trained Transformer)</span> is a next-generation AI system built to <br/>
          understand and generate human language with advanced contextual intelligence. Leveraging <br/>
          the latest developments in artificial intelligence and machine learning, S-GPT is more <br/>
          than just a chatbot — it's a powerful digital assistant designed to transform how you work, <br/>
          learn, create, and communicate.<br/>
        </p>
        {/* Our Goal */}
        <h2 className='text-center text-3xl font-semibold mb-6 text-gray-800'>What is S-GPT?</h2>
        <p className='text-center text-xl mb-4'>
          <span className='text-xl font-semibold'>S-GPT</span> is a custom implementation of a large language model (LLM), trained to understand <br/>
          natural language inputs and respond in a way that feels human, helpful, and highly accurate. <br/>
          It can answer questions, summarize documents, write content, generate code, translate languages,<br/>
          and even assist with complex decision-making tasks — all in real-time.<br/>
        </p>
        {/* Core Features */}
        <h2 className='text-center text-3xl font-semibold mb-6 text-gray-800'>Core Features</h2>
        <p className='text-center text-xl mb-4'>
          <span className='text-2xl font-semibold'>Advanced Language Understanding :</span> S-GPT interprets not just what you say, but what you mean. <br/>
          It can handle nuanced instructions, follow long conversations, and adapt to your communication style. <br/>
        </p>
        <p className='text-center text-xl mb-4'>
          <span className='text-2xl font-semibold'>🛠️ Multi-Purpose Functionality :</span> S-GPT is built with multi-purpose functionality at its core, making it<br/>
          a powerful tool for users across different fields. Whether you're a student working on assignments,<br/>
          a developer writing and debugging code, a marketer crafting campaigns, a business owner managing <br/>
          daily operations, or a researcher analyzing complex data, S-GPT is designed to assist you.<br/>
        </p>
        <p className='text-center text-xl mb-4'>
          <span className='text-2xl font-semibold'>🔐 Privacy & Security Focused :</span> Built with enterprise-grade security in mind, S-GPT ensures that<br/>
          user data is handled with care. Depending on the deployment, your data can stay local, encrypted, <br/>
          or anonymized based on your privacy preferences <br/>
        </p>
        <p className='text-center text-xl mb-4'>
          <span className='text-2xl font-semibold'>🌍 Multilingual Capabilities :</span> S-GPT can understand and communicate in dozens of languages, <br/>
          making it ideal for global users and applications.<br/>
        </p>
        {/* Real-World Applications */}
        <h2 className='text-center text-3xl font-semibold mb-6 text-gray-800'>Real-World Applications</h2>
        <p className='text-center text-xl mb-4'>
          <span className='text-xl font-semibold'>Education :</span>  S-GPT supports students and educators with intelligent tutoring, helping learners <br/>
          understand complex topics through interactive explanations<br/>
          <br/>
          <span className='text-xl font-semibold'>Business World :</span>  S-GPT boosts productivity by automating routine tasks. It can generate detailed <br/>
          business reports, assist in drafting professional emails, summarize lengthy meetings into concise notes, <br/>
          and even extract actionable insights from raw data.<br/>
          <br/>
          <span className='text-xl font-semibold'>Technology and Software Development :</span> S-GPT acts as a virtual programming partner.<br/>
          <br/>
          <span className='text-xl font-semibold'>Creative Industries :</span> S-GPT enhances content creation by offering assistance with blogging,<br/>
           storytelling, and scriptwriting.
        </p>
        {/* Image Generation with S-GPT */}
        <h2 className='text-center text-3xl font-semibold mb-6 text-gray-800'>Image Generation with S-GPT</h2>
        <p className='text-center text-xl mb-4'>
          One of the standout features of S-GPT is its AI Image Generator — a powerful tool that transforms<br/>
          text prompts into stunning visuals. Perfect for designers, marketers,<br/>
          content creators, and educators.<br/>
        </p>
      </div>

      {/* Footer */}
      <footer className="py-8 mt-8 rounded-lg">
        <div className="container mx-auto px-4">
          <h3 className="text-center text-2xl font-semibold mb-6">Connect With Us</h3>
          <div className="flex justify-center space-x-8 mb-6">
            {/* Instagram */}
            <a 
              href="https://www.instagram.com/new_smart_gpt?utm_source=qr&igsh=MXRucDgxaXpqdzIzNA==" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-300 flex flex-col items-center"
            >
              <img src="/icons/instagram.png" alt="Instagram" className="w-8 h-8" />
              <span className="mt-2 text-sm">Instagram</span>
            </a>
            
            {/* Facebook */}
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-300 flex flex-col items-center"
            >
              <img src="/icons/facebook.png" alt="Facebook" className="w-8 h-8" />
              <span className="mt-2 text-sm">Facebook</span>
            </a>
            
            {/* YouTube */}
            <a 
              href="https://www.youtube.com/@Smart-GPT.2" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-300 flex flex-col items-center"
            >
              <img src="/icons/youtube.png" alt="YouTube" className="w-8 h-8" />
              <span className="mt-2 text-sm">YouTube</span>
            </a>
            
            {/* WhatsApp */}
            <a 
              href="https://whatsapp.com/channel/0029VbCbHbDLCoX5UJMcA83H" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-300 flex flex-col items-center"
            >
              <img src="/icons/whatsapp.png" alt="WhatsApp" className="w-8 h-8" />
              <span className="mt-2 text-sm">WhatsApp</span>
            </a>
            
            {/* Telegram */}
            <a 
              href="https://t.me/s_gpt_ai_chat/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-300 flex flex-col items-center"
            >
              <img src="/icons/telegram.png" alt="Telegram" className="w-8 h-8" />
              <span className="mt-2 text-sm">Telegram</span>
            </a>
          </div>
          <div className="text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} S-GPT. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default About