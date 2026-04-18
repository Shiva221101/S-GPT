import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../config/api";

const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [chats, setChats] = useState([]);
    const [selectedChat, setSelectedChat] = useState(null);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
    const [loading, setLoading] = useState(false);

    // Fetch user from localStorage on mount
    const fetchUser = async () => {
        const storedUser = localStorage.getItem('user');
        const token = localStorage.getItem('token');
        
        if (storedUser && token) {
            setUser(JSON.parse(storedUser));
            try {
                const response = await api.get('/auth/me');
                setUser(response.data.user);
                localStorage.setItem('user', JSON.stringify(response.data.user));
            } catch (error) {
                console.error('Session expired:', error);
                logout();
            }
        }
    };

    // Fetch user chats
    const fetchUserChats = async () => {
        if (!user) return;
        
        setLoading(true);
        try {
            const response = await api.get('/chats');
            setChats(response.data.chats);
            if (response.data.chats.length > 0 && !selectedChat) {
                setSelectedChat(response.data.chats[0]);
            }
        } catch (error) {
            console.error('Error fetching chats:', error);
        } finally {
            setLoading(false);
        }
    };

    // Create new chat
    const createNewChat = async () => {
        try {
            const response = await api.post('/chats');
            const newChat = response.data.chat;
            setChats([newChat, ...chats]);
            setSelectedChat(newChat);
            navigate('/chatbox');
            return newChat;
        } catch (error) {
            console.error('Error creating chat:', error);
            return null;
        }
    };

    // Delete chat
    const deleteChat = async (chatId) => {
        try {
            await api.delete(`/chats/${chatId}`);
            const updatedChats = chats.filter(chat => chat._id !== chatId);
            setChats(updatedChats);
            if (selectedChat?._id === chatId) {
                setSelectedChat(updatedChats[0] || null);
            }
        } catch (error) {
            console.error('Error deleting chat:', error);
        }
    };

    // Send message
    const sendMessage = async (chatId, message, mode = 'text', isPublished = false) => {
        try {
            const response = await api.post(`/chats/${chatId}/messages`, {
                message,  // Note: 'message' not 'content'
                mode,     // 'text' or 'image'
                isPublished
            });
            
            if (response.data.success) {
                // Fetch updated chat
                const chatResponse = await api.get(`/chats/${chatId}`);
                const updatedChat = chatResponse.data.chat;
                
                setChats(prevChats => 
                    prevChats.map(chat => 
                        chat._id === chatId ? updatedChat : chat
                    )
                );
                setSelectedChat(updatedChat);
                
                // Update user credits
                if (response.data.creditsRemaining !== undefined) {
                    setUser(prev => ({ ...prev, credits: response.data.creditsRemaining }));
                    // Update localStorage
                    const updatedUser = { ...user, credits: response.data.creditsRemaining };
                    localStorage.setItem('user', JSON.stringify(updatedUser));
                }
                
                return updatedChat;
            }
        } catch (error) {
            console.error('Error sending message:', error.response?.data || error.message);
            throw error;
        }
    };

    // Login user
    const login = async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            const { token, user: userData } = response.data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(userData));
            setUser(userData);
            navigate('/chatbox');
            return { success: true };
        } catch (error) {
            console.error('Login error:', error.response?.data || error.message);
            return { 
                success: false, 
                error: error.response?.data?.message || 'Login failed' 
            };
        }
    };

    // Register user
    const register = async (name, email, password) => {
        try {
            const response = await api.post('/auth/register', { name, email, password });
            const { token, user: userData } = response.data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(userData));
            setUser(userData);
            navigate('/chatbox');
            return { success: true };
        } catch (error) {
            console.error('Registration error:', error.response?.data || error.message);
            return { 
                success: false, 
                error: error.response?.data?.message || 'Registration failed' 
            };
        }
    };

    // Logout user
    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        setChats([]);
        setSelectedChat(null);
        navigate('/login');
    };

    // Get credits/plans (using /credits/plans endpoint)
    const fetchPlans = async () => {
        try {
            const response = await api.get('/credits/plans');
            return response.data.plans;
        } catch (error) {
            console.error('Error fetching plans:', error);
            return [];
        }
    };

    // Purchase credits
    const purchaseCredits = async (planId) => {
        try {
            const response = await api.post('/credits/purchase', { planId });
            setUser(prev => ({ ...prev, credits: response.data.credits }));
            // Update localStorage
            const updatedUser = { ...user, credits: response.data.credits };
            localStorage.setItem('user', JSON.stringify(updatedUser));
            return { success: true, credits: response.data.credits, message: response.data.message };
        } catch (error) {
            console.error('Purchase error:', error);
            return { 
                success: false, 
                error: error.response?.data?.message || 'Purchase failed' 
            };
        }
    };

    // Fetch community images (using /images/published endpoint)
    const fetchCommunityImages = async () => {
        try {
            const response = await api.get('/images/published');
            return response.data.images;
        } catch (error) {
            console.error('Error fetching community images:', error);
            return [];
        }
    };

    // Publish image to community
    const publishImage = async (imageId) => {
        try {
            const response = await api.put(`/images/${imageId}/publish`);
            return response.data.image;
        } catch (error) {
            console.error('Error publishing image:', error);
            return null;
        }
    };

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', theme);
    }, [theme]);

    useEffect(() => {
        if (user) {
            fetchUserChats();
        }
    }, [user]);

    useEffect(() => {
        fetchUser();
    }, []);

    const value = {
        navigate,
        user,
        setUser,
        chats,
        setChats,
        selectedChat,
        setSelectedChat,
        theme,
        setTheme,
        loading,
        createNewChat,
        deleteChat,
        sendMessage,
        login,
        register,
        logout,
        fetchPlans,
        purchaseCredits,
        fetchCommunityImages,
        publishImage,
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => useContext(AppContext);