import React, { useState, useContext, useEffect, useRef } from 'react';
import { AppContext } from '../context/AppContext';
import { Send, MessageSquare, ArrowLeft, ShieldAlert } from 'lucide-react';

const ChatPanel = ({ preSelectedUserId = null, preSelectedPetId = null }) => {
  const { chats, currentUser, users, pets, sendChatMessage } = useContext(AppContext);
  const [activeThreadId, setActiveThreadId] = useState(null);
  const [inputText, setInputText] = useState('');
  const [showSidebar, setShowSidebar] = useState(true);
  const messagesEndRef = useRef(null);

  // Group chats into threads
  const getThreads = () => {
    if (!currentUser) return [];

    // Find all unique users the current user has chatted with
    const partnerIds = new Set();
    chats.forEach(c => {
      if (c.senderId === currentUser.id) {
        partnerIds.add(c.receiverId);
      } else if (c.receiverId === currentUser.id) {
        partnerIds.add(c.senderId);
      }
    });

    const threads = Array.from(partnerIds).map(partnerId => {
      const partner = users.find(u => u.id === partnerId) || { name: 'Unknown User', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150' };
      
      // Get all messages in this thread
      const threadMessages = chats.filter(c => 
        (c.senderId === currentUser.id && c.receiverId === partnerId) ||
        (c.senderId === partnerId && c.receiverId === currentUser.id)
      ).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

      const lastMsg = threadMessages[threadMessages.length - 1];
      const associatedPet = threadMessages.length > 0 && threadMessages[0].petId
        ? pets.find(p => p.id === threadMessages[0].petId)
        : null;

      return {
        partnerId,
        partner,
        messages: threadMessages,
        lastMessage: lastMsg,
        pet: associatedPet
      };
    }).sort((a, b) => new Date(b.lastMessage?.timestamp) - new Date(a.lastMessage?.timestamp));

    return threads;
  };

  const threads = getThreads();

  // If a thread is pre-selected (e.g. from clicking Chat on a pet profile)
  useEffect(() => {
    if (preSelectedUserId) {
      setActiveThreadId(preSelectedUserId);
      setShowSidebar(false);
      
      // If there are no messages yet, check if we need to mock initialize the thread
      const existingThread = threads.find(t => t.partnerId === preSelectedUserId);
      if (!existingThread && preSelectedPetId) {
        // Send a default opening inquiry or let the user write first
      }
    } else if (threads.length > 0 && !activeThreadId) {
      setActiveThreadId(threads[0].partnerId);
    }
  }, [preSelectedUserId, threads.length]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chats, activeThreadId]);

  const activeThread = threads.find(t => t.partnerId === activeThreadId);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !activeThreadId) return;

    // Use petId from the thread's first message or fallback
    const petId = activeThread?.messages?.[0]?.petId || preSelectedPetId || null;
    sendChatMessage(petId, activeThreadId, inputText.trim());
    setInputText('');
  };

  const handleThreadSelect = (partnerId) => {
    setActiveThreadId(partnerId);
    setShowSidebar(false);
  };

  if (!currentUser) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 24px', backgroundColor: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
        <MessageSquare size={48} style={{ color: 'var(--text-light)', marginBottom: '16px' }} />
        <h3>Please Log In</h3>
        <p style={{ color: 'var(--text-muted)' }}>You must be logged in to view your chat messages.</p>
      </div>
    );
  }

  return (
    <div className="chat-page" style={{ height: '560px' }}>
      {/* Sidebar - list of conversations */}
      <div className={`chat-sidebar ${showSidebar ? 'mobile-show' : ''}`} style={{ display: showSidebar ? 'flex' : 'none' }}>
        <div className="chat-sidebar-header">Conversations</div>
        <div className="chat-list">
          {threads.length === 0 ? (
            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-light)' }}>
              No messages yet. Contact shelters to start adopting!
            </div>
          ) : (
            threads.map(thread => (
              <div
                key={thread.partnerId}
                className={`chat-list-item ${activeThreadId === thread.partnerId ? 'active' : ''}`}
                onClick={() => handleThreadSelect(thread.partnerId)}
              >
                <img src={thread.partner.avatar} alt={thread.partner.name} className="user-avatar" />
                <div className="chat-item-details">
                  <div className="chat-item-name">{thread.partner.name}</div>
                  <div className="chat-item-preview">
                    {thread.lastMessage?.message}
                  </div>
                  {thread.pet && (
                    <span style={{
                      fontSize: '0.7rem',
                      backgroundColor: 'var(--primary-light)',
                      color: 'var(--primary)',
                      padding: '2px 6px',
                      borderRadius: '4px',
                      fontWeight: '700',
                      marginTop: '4px',
                      display: 'inline-block'
                    }}>
                      Re: {thread.pet.name}
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main chat window */}
      <div className={`chat-window ${!showSidebar ? '' : 'mobile-hide'}`} style={{ display: !showSidebar ? 'flex' : 'none' }}>
        {activeThread ? (
          <>
            <div className="chat-window-header">
              <div className="chat-header-user">
                <button
                  className="btn-icon btn-sm"
                  style={{ display: 'none', border: 'none' }} // Shown in CSS media queries for mobile
                  onClick={() => setShowSidebar(true)}
                  aria-label="Back to conversations"
                >
                  <ArrowLeft size={18} />
                </button>
                <img src={activeThread.partner.avatar} alt={activeThread.partner.name} className="user-avatar" />
                <div>
                  <div style={{ fontWeight: 'bold', fontSize: '1rem' }}>{activeThread.partner.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {activeThread.partner.role === 'shelter' ? 'Partner Shelter' : 'Pet Adopter'}
                  </div>
                </div>
              </div>
              {activeThread.pet && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: '600' }}>
                  <span>Query regarding:</span>
                  <strong style={{ color: 'var(--primary)' }}>{activeThread.pet.name}</strong>
                  <img
                    src={activeThread.pet.photo}
                    alt={activeThread.pet.name}
                    style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover' }}
                  />
                </div>
              )}
            </div>

            <div className="chat-messages">
              {activeThread.messages.map(msg => (
                <div
                  key={msg.id}
                  className={`chat-bubble ${msg.senderId === currentUser.id ? 'sent' : 'received'}`}
                >
                  <div>{msg.message}</div>
                  <div className="chat-timestamp">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <form className="chat-window-footer" onSubmit={handleSend}>
              <input
                type="text"
                placeholder="Type a message..."
                className="input-field"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                style={{ flex: 1 }}
                required
              />
              <button type="submit" className="btn btn-primary" aria-label="Send message">
                <Send size={16} />
              </button>
            </form>
          </>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
            <MessageSquare size={48} style={{ opacity: 0.5, marginBottom: '16px' }} />
            <p>Select a conversation thread to start chatting.</p>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 768px) {
          .chat-page {
            grid-template-columns: 1fr;
          }
          .chat-sidebar.mobile-show {
            display: flex !important;
            width: 100%;
          }
          .chat-window.mobile-hide {
            display: none !important;
          }
          .chat-window-header button {
            display: inline-flex !important;
            margin-right: 8px;
          }
        }
      `}} />
    </div>
  );
};

export default ChatPanel;
