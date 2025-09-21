'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Calendar, Clock, MapPin, Users, Plus, Edit2, Trash2, Star, Share, Bell, Filter, Search, Calendar as CalendarIcon, Eye, UserPlus } from 'lucide-react'
import { toast } from 'sonner'

export function EventManagement({ user, selectedCollege }) {
  const [events, setEvents] = useState([])
  const [myEvents, setMyEvents] = useState([])
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    type: '',
    capacity: '',
    tags: ''
  })
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [isCreating, setIsCreating] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [attendees, setAttendees] = useState([])

  // Load events on component mount
  useEffect(() => {
    loadEvents()
    loadMyEvents()
  }, [])

  const loadEvents = () => {
    // Mock events data
    const mockEvents = [
      {
        id: '1',
        title: 'Alumni Tech Meetup 2025',
        description: 'Join us for an exciting tech meetup featuring latest trends in AI and blockchain. Network with alumni from top tech companies.',
        date: '2025-02-15',
        time: '18:00',
        location: 'RVCE Auditorium',
        type: 'networking',
        capacity: 150,
        registered: 89,
        tags: ['tech', 'AI', 'blockchain', 'networking'],
        organizer: {
          id: 'org1',
          name: 'Arjun Reddy',
          role: 'alumni',
          avatar: null
        },
        isRegistered: false,
        isFavorite: true,
        status: 'upcoming'
      },
      {
        id: '2',
        title: 'Career Guidance Workshop',
        description: 'Learn about career opportunities in various industries. Get personalized advice from industry experts.',
        date: '2025-02-08',
        time: '14:00',
        location: 'Online - Zoom',
        type: 'workshop',
        capacity: 200,
        registered: 156,
        tags: ['career', 'guidance', 'workshop'],
        organizer: {
          id: 'org2',
          name: 'Sneha Patel',
          role: 'alumni',
          avatar: null
        },
        isRegistered: true,
        isFavorite: false,
        status: 'upcoming'
      },
      {
        id: '3',
        title: 'Startup Pitch Competition',
        description: 'Present your startup ideas to a panel of investors and successful entrepreneurs. Win funding and mentorship!',
        date: '2025-02-22',
        time: '10:00',
        location: 'Innovation Hub, Bangalore',
        type: 'competition',
        capacity: 50,
        registered: 32,
        tags: ['startup', 'pitch', 'investment', 'competition'],
        organizer: {
          id: 'org3',
          name: 'Vikram Singh',
          role: 'alumni',
          avatar: null
        },
        isRegistered: false,
        isFavorite: false,
        status: 'upcoming'
      },
      {
        id: '4',
        title: 'Alumni Annual Gala',
        description: 'Celebrate achievements of our alumni community. Awards ceremony, networking dinner, and entertainment.',
        date: '2025-01-25',
        time: '19:00',
        location: 'The Leela Palace, Bangalore',
        type: 'social',
        capacity: 300,
        registered: 278,
        tags: ['gala', 'awards', 'dinner', 'celebration'],
        organizer: {
          id: 'org4',
          name: 'Alumni Committee',
          role: 'college_admin',
          avatar: null
        },
        isRegistered: false,
        isFavorite: true,
        status: 'past'
      }
    ]

    setEvents(mockEvents)
  }

  const loadMyEvents = () => {
    // Mock user's events
    const mockMyEvents = [
      {
        id: 'my1',
        title: 'JavaScript Workshop for Beginners',
        description: 'Teaching the fundamentals of JavaScript to current students.',
        date: '2025-02-12',
        time: '16:00',
        location: 'Computer Lab, RVCE',
        type: 'workshop',
        capacity: 40,
        registered: 28,
        tags: ['javascript', 'coding', 'beginners'],
        status: 'upcoming'
      }
    ]

    setMyEvents(mockMyEvents)
  }

  const handleCreateEvent = async () => {
    if (!newEvent.title || !newEvent.date || !newEvent.time) {
      toast.error('Please fill in required fields')
      return
    }

    setIsCreating(true)

    try {
      const eventData = {
        id: Date.now().toString(),
        ...newEvent,
        capacity: parseInt(newEvent.capacity) || 0,
        registered: 0,
        tags: newEvent.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        organizer: {
          id: user.id,
          name: user.profileData?.name || user.USN,
          role: user.role,
          avatar: null
        },
        isRegistered: false,
        isFavorite: false,
        status: 'upcoming'
      }

      // Add to my events
      setMyEvents(prev => [eventData, ...prev])
      
      // Add to all events
      setEvents(prev => [eventData, ...prev])

      // Reset form
      setNewEvent({
        title: '',
        description: '',
        date: '',
        time: '',
        location: '',
        type: '',
        capacity: '',
        tags: ''
      })

      toast.success('Event created successfully!')
    } catch (error) {
      console.error('Create event error:', error)
      toast.error('Failed to create event')
    } finally {
      setIsCreating(false)
    }
  }

  const handleEventRegistration = (eventId) => {
    setEvents(prev => prev.map(event => 
      event.id === eventId 
        ? { 
            ...event, 
            isRegistered: !event.isRegistered,
            registered: event.isRegistered ? event.registered - 1 : event.registered + 1
          }
        : event
    ))

    const event = events.find(e => e.id === eventId)
    toast.success(
      event?.isRegistered 
        ? `Unregistered from "${event.title}"` 
        : `Registered for "${event.title}"!`
    )
  }

  const toggleFavorite = (eventId) => {
    setEvents(prev => prev.map(event => 
      event.id === eventId 
        ? { ...event, isFavorite: !event.isFavorite }
        : event
    ))

    const event = events.find(e => e.id === eventId)
    toast.success(
      event?.isFavorite 
        ? `Removed "${event.title}" from favorites` 
        : `Added "${event.title}" to favorites!`
    )
  }

  const viewEventDetails = (event) => {
    setSelectedEvent(event)
    
    // Mock attendees data
    const mockAttendees = [
      {
        id: '1',
        name: 'Raj Kumar',
        role: 'student',
        avatar: null
      },
      {
        id: '2', 
        name: 'Priya Singh',
        role: 'alumni',
        avatar: null
      },
      {
        id: '3',
        name: 'Amit Patel',
        role: 'fresh_alumni',
        avatar: null
      }
    ]
    
    setAttendees(mockAttendees)
  }

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesFilter = filterType === 'all' || event.type === filterType
    
    return matchesSearch && matchesFilter
  })

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short', 
      day: 'numeric'
    })
  }

  const formatTime = (timeStr) => {
    return new Date(`2000-01-01T${timeStr}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  const getEventTypeColor = (type) => {
    const colors = {
      'networking': 'bg-blue-100 text-blue-700 border-blue-200',
      'workshop': 'bg-green-100 text-green-700 border-green-200',
      'competition': 'bg-orange-100 text-orange-700 border-orange-200',
      'social': 'bg-purple-100 text-purple-700 border-purple-200',
      'seminar': 'bg-yellow-100 text-yellow-700 border-yellow-200'
    }
    return colors[type] || 'bg-gray-100 text-gray-700 border-gray-200'
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="browse" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-white shadow-sm">
          <TabsTrigger value="browse" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
            <Calendar className="w-4 h-4 mr-2" />
            Browse Events
          </TabsTrigger>
          <TabsTrigger value="my-events" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
            <Users className="w-4 h-4 mr-2" />
            My Events
          </TabsTrigger>
          <TabsTrigger value="create" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
            <Plus className="w-4 h-4 mr-2" />
            Create Event
          </TabsTrigger>
        </TabsList>

        {/* Browse Events Tab */}
        <TabsContent value="browse" className="space-y-6">
          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search events..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Events</SelectItem>
                <SelectItem value="networking">Networking</SelectItem>
                <SelectItem value="workshop">Workshop</SelectItem>
                <SelectItem value="competition">Competition</SelectItem>
                <SelectItem value="social">Social</SelectItem>
                <SelectItem value="seminar">Seminar</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Events Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <Card key={event.id} className="backdrop-blur-sm bg-white/90 border-0 shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <Badge variant="outline" className={`${getEventTypeColor(event.type)} border`}>
                      {event.type}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleFavorite(event.id)}
                        className="p-1"
                      >
                        <Star className={`w-4 h-4 ${event.isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`} />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-1">
                        <Share className="w-4 h-4 text-gray-400" />
                      </Button>
                    </div>
                  </div>
                  <CardTitle className="text-lg leading-tight">{event.title}</CardTitle>
                  <CardDescription className="text-sm line-clamp-2">
                    {event.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Event Details */}
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{formatTime(event.time)}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span className="truncate">{event.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{event.registered}/{event.capacity} registered</span>
                    </div>
                  </div>

                  {/* Tags */}
                  {event.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {event.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {event.tags.length > 3 && (
                        <Badge variant="secondary" className="text-xs">
                          +{event.tags.length - 3}
                        </Badge>
                      )}
                    </div>
                  )}

                  {/* Organizer */}
                  <div className="flex items-center space-x-2 pt-2 border-t border-gray-100">
                    <Avatar className="w-6 h-6">
                      <AvatarImage src={event.organizer.avatar} />
                      <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs">
                        {event.organizer.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-gray-600">by {event.organizer.name}</span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => viewEventDetails(event)}
                      className="flex-1"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      Details
                    </Button>
                    {event.status === 'upcoming' && (
                      <Button
                        size="sm"
                        onClick={() => handleEventRegistration(event.id)}
                        className={`flex-1 ${
                          event.isRegistered 
                            ? 'bg-green-600 hover:bg-green-700' 
                            : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
                        }`}
                      >
                        <UserPlus className="w-4 h-4 mr-1" />
                        {event.isRegistered ? 'Registered' : 'Register'}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* My Events Tab */}
        <TabsContent value="my-events" className="space-y-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myEvents.map((event) => (
              <Card key={event.id} className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <Badge variant="outline" className={`${getEventTypeColor(event.type)} border`}>
                      {event.type}
                    </Badge>
                    <div className="flex items-center space-x-1">
                      <Button variant="ghost" size="sm" className="p-1">
                        <Edit2 className="w-4 h-4 text-gray-400" />
                      </Button>
                      <Button variant="ghost" size="sm" className="p-1">
                        <Trash2 className="w-4 h-4 text-gray-400" />
                      </Button>
                    </div>
                  </div>
                  <CardTitle className="text-lg">{event.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {event.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(event.date)}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Clock className="w-4 h-4" />
                      <span>{formatTime(event.time)}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <Users className="w-4 h-4" />
                      <span>{event.registered}/{event.capacity} registered</span>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    <Users className="w-4 h-4 mr-2" />
                    Manage Attendees
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {myEvents.length === 0 && (
            <Card className="text-center py-12">
              <CardContent>
                <div className="space-y-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 flex items-center justify-center mx-auto">
                    <Calendar className="w-8 h-8 text-gray-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium mb-2">No events created yet</h3>
                    <p className="text-gray-500">Create your first event to get started!</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Create Event Tab */}
        <TabsContent value="create" className="space-y-6">
          <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
            <CardHeader>
              <CardTitle>Create New Event</CardTitle>
              <CardDescription>
                Organize an event for your alumni community
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="event-title">Event Title *</Label>
                  <Input
                    id="event-title"
                    placeholder="Enter event title..."
                    value={newEvent.title}
                    onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="event-type">Event Type *</Label>
                  <Select value={newEvent.type} onValueChange={(value) => setNewEvent({...newEvent, type: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select event type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="networking">Networking</SelectItem>
                      <SelectItem value="workshop">Workshop</SelectItem>
                      <SelectItem value="competition">Competition</SelectItem>
                      <SelectItem value="social">Social</SelectItem>
                      <SelectItem value="seminar">Seminar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="event-description">Description *</Label>
                <Textarea
                  id="event-description"
                  placeholder="Describe your event..."
                  value={newEvent.description}
                  onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                  rows={4}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="event-date">Date *</Label>
                  <Input
                    id="event-date"
                    type="date"
                    value={newEvent.date}
                    onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="event-time">Time *</Label>
                  <Input
                    id="event-time"
                    type="time"
                    value={newEvent.time}
                    onChange={(e) => setNewEvent({...newEvent, time: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="event-location">Location</Label>
                  <Input
                    id="event-location"
                    placeholder="Event location..."
                    value={newEvent.location}
                    onChange={(e) => setNewEvent({...newEvent, location: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="event-capacity">Capacity</Label>
                  <Input
                    id="event-capacity"
                    type="number"
                    placeholder="Maximum attendees..."
                    value={newEvent.capacity}
                    onChange={(e) => setNewEvent({...newEvent, capacity: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="event-tags">Tags (comma-separated)</Label>
                <Input
                  id="event-tags"
                  placeholder="networking, tech, workshop..."
                  value={newEvent.tags}
                  onChange={(e) => setNewEvent({...newEvent, tags: e.target.value})}
                />
              </div>

              <Button 
                onClick={handleCreateEvent}
                disabled={isCreating}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                {isCreating ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded-full bg-white/30 animate-spin border-2 border-transparent border-t-white"></div>
                    <span>Creating Event...</span>
                  </div>
                ) : (
                  <>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Event
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Event Details Modal would go here - simplified for now */}
    </div>
  )
}