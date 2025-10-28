import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CollaborationChat = ({
  currentUser,
  onSendMessage,
  className = ''
}) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeUsers, setActiveUsers] = useState([]);
  const [chatMode, setChatMode] = useState('general'); // general, help, code-review
  const messagesEndRef = useRef(null);

  const mockMessages = [
  {
    id: 1,
    sender: "Sarah Chen",
    senderAvatar: "https://images.unsplash.com/photo-1668049221607-1f2df20621cc",
    senderAvatarAlt: "Professional headshot of Asian woman with shoulder-length black hair smiling at camera",
    content: "Hey everyone! I'm working on the useState hook exercise. Anyone else finding the state update pattern tricky?",
    timestamp: new Date(Date.now() - 300000),
    type: "message",
    reactions: [
    { emoji: "👍", count: 3, users: ["Mike", "Alex", "Lisa"] },
    { emoji: "❤️", count: 1, users: ["John"] }]

  },
  {
    id: 2,
    sender: "Mike Rodriguez",
    senderAvatar: "https://images.unsplash.com/photo-1724128195747-dd25cba7860f",
    senderAvatarAlt: "Professional headshot of Hispanic man with short black hair in navy suit",
    content: "I had the same issue! The key is remembering that state updates are asynchronous. Try using the functional update pattern: setState(prev => prev + 1)",
    timestamp: new Date(Date.now() - 240000),
    type: "message",
    isHelpful: true
  },
  {
    id: 3,
    sender: "Alex Thompson",
    senderAvatar: "https://images.unsplash.com/photo-1723607528434-21cde67167c4",
    senderAvatarAlt: "Professional headshot of Caucasian man with brown hair and beard in blue shirt",
    content: `Here's a quick example that might help:

const [count, setCount] = useState(0);

// Instead of this:
setCount(count + 1);

// Use this for reliable updates:
setCount(prevCount => prevCount + 1);`,
    timestamp: new Date(Date.now() - 180000),
    type: "code",
    language: "javascript"
  },
  {
    id: 4,
    sender: "Lisa Park",
    senderAvatar: "https://images.unsplash.com/photo-1597621969117-1a305d3e0c68",
    senderAvatarAlt: "Professional headshot of Asian woman with long black hair in white blazer",
    content: "Thanks Alex! That makes so much sense now. I was wondering why my counter wasn\'t working properly in rapid clicks.",
    timestamp: new Date(Date.now() - 120000),
    type: "message"
  },
  {
    id: 5,
    sender: "Instructor Bot",
    senderAvatar: "https://images.unsplash.com/photo-1677212004257-103cfa6b59d0",
    senderAvatarAlt: "Futuristic robot head with glowing blue eyes and metallic silver surface",
    content: "Great discussion! Remember that React batches state updates for performance. If you need to update state based on the previous state, always use the functional update pattern. 🤖",
    timestamp: new Date(Date.now() - 60000),
    type: "bot",
    isOfficial: true
  }];


  const mockActiveUsers = [
  {
    id: 1,
    name: "Sarah Chen",
    avatar: "https://images.unsplash.com/photo-1668049221607-1f2df20621cc",
    avatarAlt: "Professional headshot of Asian woman with shoulder-length black hair smiling at camera",
    status: "online",
    role: "student"
  },
  {
    id: 2,
    name: "Mike Rodriguez",
    avatar: "https://images.unsplash.com/photo-1724128195747-dd25cba7860f",
    avatarAlt: "Professional headshot of Hispanic man with short black hair in navy suit",
    status: "online",
    role: "student"
  },
  {
    id: 3,
    name: "Alex Thompson",
    avatar: "https://images.unsplash.com/photo-1723607528434-21cde67167c4",
    avatarAlt: "Professional headshot of Caucasian man with brown hair and beard in blue shirt",
    status: "online",
    role: "mentor"
  },
  {
    id: 4,
    name: "Lisa Park",
    avatar: "https://images.unsplash.com/photo-1597621969117-1a305d3e0c68",
    avatarAlt: "Professional headshot of Asian woman with long black hair in white blazer",
    status: "away",
    role: "student"
  }];


  useEffect(() => {
    setMessages(mockMessages);
    setActiveUsers(mockActiveUsers);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSendMessage = () => {
    if (!newMessage?.trim()) return;

    const message = {
      id: Date.now(),
      sender: currentUser?.name || "You",
      senderAvatar: currentUser?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face",
      senderAvatarAlt: "Your profile picture showing a friendly professional headshot",
      content: newMessage,
      timestamp: new Date(),
      type: "message"
    };

    setMessages((prev) => [...prev, message]);
    setNewMessage('');
    onSendMessage?.(message);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSendMessage();
    }
  };

  const formatTime = (timestamp) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })?.format(timestamp);
  };

  const addReaction = (messageId, emoji) => {
    setMessages((prev) => prev?.map((msg) => {
      if (msg?.id === messageId) {
        const existingReaction = msg?.reactions?.find((r) => r?.emoji === emoji);
        if (existingReaction) {
          return {
            ...msg,
            reactions: msg?.reactions?.map((r) =>
            r?.emoji === emoji ?
            { ...r, count: r?.count + 1, users: [...r?.users, "You"] } :
            r
            )
          };
        } else {
          return {
            ...msg,
            reactions: [...(msg?.reactions || []), { emoji, count: 1, users: ["You"] }]
          };
        }
      }
      return msg;
    }));
  };

  const chatModes = [
  { id: 'general', name: 'General', icon: 'MessageCircle' },
  { id: 'help', name: 'Help', icon: 'HelpCircle' },
  { id: 'code-review', name: 'Code Review', icon: 'Code' }];


  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden flex flex-col h-full ${className}`}>
      {/* Chat Header */}
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Icon name="Users" size={16} className="text-brand-cyan" />
            <span className="text-sm font-medium text-foreground">Collaboration Chat</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-accent rounded-full pulse-node" />
            <span className="text-xs text-muted-foreground">{activeUsers?.length} online</span>
          </div>
        </div>

        {/* Chat Mode Tabs */}
        <div className="flex space-x-1">
          {chatModes?.map((mode) =>
          <button
            key={mode?.id}
            onClick={() => setChatMode(mode?.id)}
            className={`
                flex items-center space-x-1 px-3 py-1.5 rounded-md text-xs font-medium transition-colors
                ${chatMode === mode?.id ?
            'bg-primary text-primary-foreground' :
            'text-muted-foreground hover:text-foreground hover:bg-muted'}
              `
            }>

              <Icon name={mode?.icon} size={12} />
              <span>{mode?.name}</span>
            </button>
          )}
        </div>
      </div>
      {/* Active Users */}
      <div className="p-3 border-b border-border">
        <div className="flex items-center space-x-2 overflow-x-auto">
          {activeUsers?.map((user) =>
          <div key={user?.id} className="flex items-center space-x-1 flex-shrink-0">
              <div className="relative">
                <div className="w-6 h-6 rounded-full overflow-hidden">
                  <img
                  src={user?.avatar}
                  alt={user?.avatarAlt}
                  className="w-full h-full object-cover" />

                </div>
                <div className={`
                  absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border border-background
                  ${user?.status === 'online' ? 'bg-accent' : 'bg-yellow-500'}
                `} />
              </div>
              <span className="text-xs text-muted-foreground">{user?.name?.split(' ')?.[0]}</span>
              {user?.role === 'mentor' &&
            <Icon name="Star" size={10} className="text-brand-amber" />
            }
            </div>
          )}
        </div>
      </div>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages?.map((message) =>
        <div key={message?.id} className="group">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                <img
                src={message?.senderAvatar}
                alt={message?.senderAvatarAlt}
                className="w-full h-full object-cover" />

              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="text-sm font-medium text-foreground">
                    {message?.sender}
                  </span>
                  {message?.isOfficial &&
                <Icon name="Shield" size={12} className="text-brand-cyan" />
                }
                  {message?.isHelpful &&
                <Icon name="Award" size={12} className="text-brand-amber" />
                }
                  <span className="text-xs text-muted-foreground">
                    {formatTime(message?.timestamp)}
                  </span>
                </div>
                
                {message?.type === 'code' ?
              <div className="bg-gray-900 rounded-lg p-3 font-mono text-sm text-gray-100 overflow-x-auto">
                    <pre className="whitespace-pre-wrap">{message?.content}</pre>
                  </div> :

              <p className="text-sm text-muted-foreground whitespace-pre-wrap">
                    {message?.content}
                  </p>
              }

                {/* Reactions */}
                {message?.reactions && message?.reactions?.length > 0 &&
              <div className="flex items-center space-x-1 mt-2">
                    {message?.reactions?.map((reaction, index) =>
                <button
                  key={index}
                  onClick={() => addReaction(message?.id, reaction?.emoji)}
                  className="flex items-center space-x-1 px-2 py-1 bg-muted rounded-full text-xs hover:bg-muted/80 transition-colors">

                        <span>{reaction?.emoji}</span>
                        <span className="text-muted-foreground">{reaction?.count}</span>
                      </button>
                )}
                  </div>
              }

                {/* Quick Reactions */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity mt-1">
                  <div className="flex items-center space-x-1">
                    {['👍', '❤️', '😊', '🎉']?.map((emoji) =>
                  <button
                    key={emoji}
                    onClick={() => addReaction(message?.id, emoji)}
                    className="w-6 h-6 flex items-center justify-center rounded hover:bg-muted transition-colors text-xs">

                        {emoji}
                      </button>
                  )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {isTyping &&
        <div className="flex items-center space-x-2 text-muted-foreground">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
              <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            </div>
            <span className="text-xs">Someone is typing...</span>
          </div>
        }
        
        <div ref={messagesEndRef} />
      </div>
      {/* Message Input */}
      <div className="p-4 border-t border-border">
        <div className="flex items-end space-x-2">
          <div className="flex-1">
            <Input
              type="text"
              placeholder="Type your message... (Shift+Enter for new line)"
              value={newMessage}
              onChange={(e) => setNewMessage(e?.target?.value)}
              onKeyPress={handleKeyPress}
              className="resize-none" />

          </div>
          
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8">

              <Icon name="Paperclip" size={16} />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="w-8 h-8">

              <Icon name="Smile" size={16} />
            </Button>
            
            <Button
              variant="default"
              size="icon"
              onClick={handleSendMessage}
              disabled={!newMessage?.trim()}
              className="w-8 h-8 bg-brand-cyan hover:bg-brand-cyan/90">

              <Icon name="Send" size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>);

};

export default CollaborationChat;