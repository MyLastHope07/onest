'use client'

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { MessageCircle, Send, Users, Search, MoreVertical, Phone, Video, Smile, Paperclip, Image as ImageIcon } from 'lucide-react'
import { toast } from 'sonner'

export function ChatSystem({ user, selectedCollege }) {
  const [conversations, setConversations] = useState([])
  const [activeChat, setActiveChat] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [onlineUsers, setOnlineUsers] = useState(new Set())
  const messagesEndRef = useRef(null)

  // Mock data for demonstration
  useEffect(() => {
    loadConversations()
    // Simulate real-time updates
    const interval = setInterval(() => {
      simulateNewMessage()
    }, 30000) // New message every 30 seconds

    return () => clearInterval(interval)
  }, [])

  const loadConversations = () => {
    // Mock conversations data
    const mockConversations = [
      {
        id: '1',
        type: 'direct',
        name: 'Rajesh Kumar',
        role: 'alumni',
        avatar: null,
        lastMessage: 'Hey, I saw your startup idea about fintech!',
        timestamp: new Date(Date.now() - 1000 * 60 * 5),
        unreadCount: 2,
        isOnline: true
      },
      {
        id: '2',
        type: 'group',
        name: 'RVCE Alumni Network',
        avatar: null,
        lastMessage: 'Welcome all new members!',
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        unreadCount: 0,
        memberCount: 156,
        isOnline: false
      },
      {
        id: '3',
        type: 'direct',
        name: 'Priya Sharma',
        role: 'student',
        avatar: null,
        lastMessage: 'Thanks for the job referral!',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
        unreadCount: 0,
        isOnline: true
      },
      {
        id: '4',
        type: 'group',
        name: 'Tech Entrepreneurs',
        avatar: null,
        lastMessage: 'Anyone interested in AI startups?',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
        unreadCount: 5,
        memberCount: 42,
        isOnline: false
      }
    ]

    setConversations(mockConversations)
    setOnlineUsers(new Set(['1', '3'])) // Rajesh and Priya are online
  }

  const loadMessages = (chatId) => {
    // Mock messages data
    const mockMessages = [
      {
        id: '1',
        senderId: '1',
        senderName: 'Rajesh Kumar',
        content: 'Hey! I saw your startup idea about fintech. Very interesting!',
        timestamp: new Date(Date.now() - 1000 * 60 * 10),
        type: 'text'
      },
      {
        id: '2',
        senderId: user.id,
        senderName: user.profileData?.name || user.USN,
        content: 'Thank you! I\'d love to discuss it further.',
        timestamp: new Date(Date.now() - 1000 * 60 * 8),
        type: 'text'
      },
      {
        id: '3',
        senderId: '1',
        senderName: 'Rajesh Kumar',
        content: 'I have 5 years of experience in fintech. Would you like to collaborate?',
        timestamp: new Date(Date.now() - 1000 * 60 * 5),
        type: 'text'
      },
      {
        id: '4',
        senderId: user.id,
        senderName: user.profileData?.name || user.USN,
        content: 'That would be amazing! When can we schedule a call?',
        timestamp: new Date(Date.now() - 1000 * 60 * 2),
        type: 'text'
      }
    ]

    setMessages(mockMessages)
    setTimeout(scrollToBottom, 100)
  }

  const simulateNewMessage = () => {
    if (Math.random() > 0.7 && conversations.length > 0) {
      const randomConv = conversations[Math.floor(Math.random() * conversations.length)]
      const newMsg = {
        id: Date.now().toString(),
        senderId: randomConv.id,
        senderName: randomConv.name,
        content: 'This is a simulated real-time message!',
        timestamp: new Date(),
        type: 'text'
      }

      if (activeChat?.id === randomConv.id) {
        setMessages(prev => [...prev, newMsg])
        scrollToBottom()
      }

      // Update conversation with new message
      setConversations(prev => prev.map(conv => 
        conv.id === randomConv.id 
          ? { ...conv, lastMessage: newMsg.content, timestamp: newMsg.timestamp, unreadCount: conv.unreadCount + 1 }
          : conv
      ))

      toast.success(`New message from ${randomConv.name}`)
    }
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !activeChat) return

    const message = {
      id: Date.now().toString(),
      senderId: user.id,
      senderName: user.profileData?.name || user.USN,
      content: newMessage.trim(),
      timestamp: new Date(),
      type: 'text'
    }

    setMessages(prev => [...prev, message])
    setNewMessage('')
    
    // Update conversation
    setConversations(prev => prev.map(conv => 
      conv.id === activeChat.id 
        ? { ...conv, lastMessage: message.content, timestamp: message.timestamp }
        : conv
    ))

    setTimeout(scrollToBottom, 100)

    // Simulate response after 2 seconds
    setTimeout(() => {
      const response = {
        id: (Date.now() + 1).toString(),
        senderId: activeChat.id,
        senderName: activeChat.name,
        content: 'Thanks for the message! I\'ll get back to you soon.',
        timestamp: new Date(),
        type: 'text'
      }
      setMessages(prev => [...prev, response])
      scrollToBottom()
    }, 2000)
  }

  const handleChatSelect = (chat) => {
    setActiveChat(chat)
    loadMessages(chat.id)
    
    // Mark as read
    setConversations(prev => prev.map(conv => 
      conv.id === chat.id ? { ...conv, unreadCount: 0 } : conv
    ))
  }

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const formatTime = (timestamp) => {
    const now = new Date()
    const diff = now - timestamp

    if (diff < 1000 * 60 * 60 * 24) {
      return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    } else if (diff < 1000 * 60 * 60 * 24 * 7) {
      return timestamp.toLocaleDateString([], { weekday: 'short' })
    } else {
      return timestamp.toLocaleDateString([], { month: 'short', day: 'numeric' })
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
      {/* Conversations List */}
      <Card className="lg:col-span-1 backdrop-blur-sm bg-white/90 border-0 shadow-xl">
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center space-x-2 text-lg">
            <MessageCircle className="w-5 h-5 text-blue-600" />
            <span>Messages</span>
          </CardTitle>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-gray-50 border-gray-200"
            />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <ScrollArea className="h-[450px]">
            <div className="space-y-1 p-4">
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => handleChatSelect(conversation)}
                  className={`p-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-blue-50 ${
                    activeChat?.id === conversation.id ? 'bg-blue-100 border border-blue-200' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={conversation.avatar} />
                        <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                          {conversation.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      {conversation.type === 'direct' && onlineUsers.has(conversation.id) && (
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-sm truncate">{conversation.name}</span>
                          {conversation.type === 'group' && (
                            <Badge variant="secondary" className="text-xs">
                              <Users className="w-3 h-3 mr-1" />
                              {conversation.memberCount}
                            </Badge>
                          )}
                        </div>
                        <div className="flex flex-col items-end space-y-1">
                          <span className="text-xs text-gray-500">{formatTime(conversation.timestamp)}</span>
                          {conversation.unreadCount > 0 && (
                            <Badge className="bg-red-500 text-white text-xs px-2 py-1 rounded-full min-w-[20px] h-5 flex items-center justify-center">
                              {conversation.unreadCount}
                            </Badge>
                          )}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 truncate mt-1">{conversation.lastMessage}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>

      {/* Chat Area */}
      <Card className="lg:col-span-2 backdrop-blur-sm bg-white/90 border-0 shadow-xl flex flex-col">
        {activeChat ? (
          <>
            {/* Chat Header */}
            <CardHeader className="pb-3 border-b border-gray-100">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={activeChat.avatar} />
                      <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                        {activeChat.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    {activeChat.type === 'direct' && onlineUsers.has(activeChat.id) && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold">{activeChat.name}</h3>
                    <p className="text-sm text-gray-500">
                      {activeChat.type === 'direct' 
                        ? onlineUsers.has(activeChat.id) ? 'Online' : 'Last seen recently'
                        : `${activeChat.memberCount} members`
                      }
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {activeChat.type === 'direct' && (
                    <>
                      <Button variant="ghost" size="sm">
                        <Phone className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Video className="w-4 h-4" />
                      </Button>
                    </>
                  )}
                  <Button variant="ghost" size="sm">
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>

            {/* Messages Area */}
            <CardContent className="flex-1 p-0 overflow-hidden">
              <ScrollArea className="h-[350px] px-4 py-2">
                <div className="space-y-4">
                  {messages.map((message, index) => {
                    const isOwnMessage = message.senderId === user.id
                    const showSender = index === 0 || messages[index - 1].senderId !== message.senderId

                    return (
                      <div
                        key={message.id}
                        className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                      >
                        <div className={`max-w-[70%] ${isOwnMessage ? 'order-1' : 'order-2'}`}>
                          {showSender && !isOwnMessage && (
                            <p className="text-xs text-gray-500 mb-1 ml-2">{message.senderName}</p>
                          )}
                          <div
                            className={`p-3 rounded-lg ${
                              isOwnMessage
                                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                                : 'bg-gray-100 text-gray-800'
                            }`}
                          >
                            <p className="text-sm leading-relaxed">{message.content}</p>
                            <p className={`text-xs mt-1 ${isOwnMessage ? 'text-blue-100' : 'text-gray-500'}`}>
                              {formatTime(message.timestamp)}
                            </p>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>
            </CardContent>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-100">
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm" className="shrink-0">
                  <Paperclip className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="shrink-0">
                  <ImageIcon className="w-4 h-4" />
                </Button>
                <div className="flex-1 relative">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="pr-10 border-gray-200 focus:ring-2 focus:ring-blue-500/20"
                  />
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="absolute right-1 top-1/2 transform -translate-y-1/2"
                  >
                    <Smile className="w-4 h-4" />
                  </Button>
                </div>
                <Button 
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="shrink-0 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center mx-auto">
                <MessageCircle className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-medium text-gray-800">Select a conversation</h3>
                <p className="text-gray-500">Choose a conversation to start messaging</p>
              </div>
            </div>
          </div>
        )}
      </Card>
    </div>
  )
}