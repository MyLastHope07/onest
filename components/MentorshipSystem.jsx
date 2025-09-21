'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import { Star, Users, GraduationCap, Briefcase, MessageCircle, Calendar, Award, Target, CheckCircle, Clock, Filter, Search, User, Heart, TrendingUp } from 'lucide-react'
import { toast } from 'sonner'

export function MentorshipSystem({ user, selectedCollege }) {
  const [mentors, setMentors] = useState([])
  const [mentees, setMentees] = useState([])
  const [myMentorships, setMyMentorships] = useState([])
  const [matches, setMatches] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterDomain, setFilterDomain] = useState('all')
  const [mentorProfile, setMentorProfile] = useState({
    isAvailable: false,
    domains: [],
    experience: '',
    bio: '',
    sessionTypes: [],
    availability: ''
  })

  useEffect(() => {
    loadMentorshipData()
    loadMatches()
  }, [])

  const loadMentorshipData = () => {
    // Mock mentors data
    const mockMentors = [
      {
        id: 'mentor1',
        name: 'Rajesh Kumar',
        role: 'alumni',
        company: 'Google',
        designation: 'Senior Software Engineer',
        domains: ['Software Engineering', 'AI/ML', 'System Design'],
        experience: '8 years',
        rating: 4.9,
        reviewCount: 47,
        bio: 'Passionate about helping students transition into tech careers. Specialized in backend systems and machine learning.',
        sessionTypes: ['1:1 Mentoring', 'Code Review', 'Career Guidance'],
        availability: 'Weekends',
        location: 'Bangalore, India',
        avatar: null,
        menteeCount: 12,
        successStories: 8
      },
      {
        id: 'mentor2', 
        name: 'Priya Sharma',
        role: 'alumni',
        company: 'Microsoft',
        designation: 'Product Manager',
        domains: ['Product Management', 'Strategy', 'Leadership'],
        experience: '6 years',
        rating: 4.8,
        reviewCount: 32,
        bio: 'Former founder turned PM. Love helping aspiring entrepreneurs and product enthusiasts.',
        sessionTypes: ['Product Strategy', 'Startup Advice', 'Leadership'],
        availability: 'Evenings',
        location: 'Seattle, USA',
        avatar: null,
        menteeCount: 8,
        successStories: 5
      },
      {
        id: 'mentor3',
        name: 'Vikram Singh',
        role: 'alumni',
        company: 'Goldman Sachs',
        designation: 'VP, Investment Banking',
        domains: ['Finance', 'Investment Banking', 'Consulting'],
        experience: '10 years',
        rating: 4.7,
        reviewCount: 28,
        bio: 'Helping students break into finance and consulting. Focus on interview prep and industry insights.',
        sessionTypes: ['Interview Prep', 'Industry Insights', 'Resume Review'],
        availability: 'Flexible',
        location: 'New York, USA',
        avatar: null,
        menteeCount: 15,
        successStories: 12
      }
    ]

    setMentors(mockMentors)

    // Mock user's mentorship data
    if (user?.role === 'alumni') {
      setMyMentorships([
        {
          id: 'mentee1',
          name: 'Amit Patel',
          role: 'student',
          course: 'Computer Science',
          year: '3rd Year',
          interests: ['Web Development', 'Machine Learning'],
          goal: 'Internship at FAANG companies',
          status: 'active',
          progress: 65,
          sessionsCompleted: 8,
          nextSession: '2025-02-10',
          avatar: null
        }
      ])
    } else {
      // Mock mentorship requests for students
      setMyMentorships([
        {
          id: 'req1',
          mentorName: 'Rajesh Kumar',
          company: 'Google',
          status: 'pending',
          requestDate: '2025-01-28',
          message: 'Hi Rajesh, I\'m interested in learning about software engineering at Google...'
        }
      ])
    }
  }

  const loadMatches = () => {
    // AI-powered matching algorithm (mock)
    const mockMatches = [
      {
        id: 'match1',
        mentor: mentors[0],
        compatibility: 92,
        reasons: [
          'Similar technical interests (AI/ML)',
          'Target company alignment (FAANG)',
          'Strong system design focus',
          'Excellent mentoring track record'
        ],
        matchType: 'technical'
      },
      {
        id: 'match2',
        mentor: mentors[1],
        compatibility: 85,
        reasons: [
          'Product management interest',
          'Startup background alignment',
          'Leadership development focus'
        ],
        matchType: 'career'
      }
    ]

    setMatches(mockMatches)
  }

  const handleMentorRequest = async (mentorId, message) => {
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast.success('Mentorship request sent successfully!')
      
      // Update state
      setMyMentorships(prev => [...prev, {
        id: Date.now().toString(),
        mentorId,
        status: 'pending',
        requestDate: new Date().toISOString().split('T')[0],
        message
      }])
    } catch (error) {
      toast.error('Failed to send mentorship request')
    }
  }

  const handleBecomeMentor = async () => {
    try {
      // Mock API call to register as mentor
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      toast.success('Mentor profile created! You can now accept mentees.')
      
      // Update mentor profile state
      setMentorProfile(prev => ({ ...prev, isAvailable: true }))
    } catch (error) {
      toast.error('Failed to create mentor profile')
    }
  }

  const filteredMentors = mentors.filter(mentor => {
    const matchesSearch = mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         mentor.domains.some(domain => domain.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesDomain = filterDomain === 'all' || 
                         mentor.domains.some(domain => domain.toLowerCase().includes(filterDomain.toLowerCase()))
    
    return matchesSearch && matchesDomain
  })

  const MentorCard = ({ mentor, showMatchScore = false, matchScore = 0 }) => (
    <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]">
      <CardHeader className="pb-3">
        <div className="flex items-start space-x-4">
          <Avatar className="w-16 h-16 border-4 border-white shadow-lg">
            <AvatarImage src={mentor.avatar} />
            <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-lg">
              {mentor.name.charAt(0).toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg truncate">{mentor.name}</h3>
                <p className="text-sm text-gray-600">{mentor.designation}</p>
                <p className="text-sm font-medium text-blue-600">{mentor.company}</p>
              </div>
              {showMatchScore && (
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">{matchScore}%</div>
                  <div className="text-xs text-gray-500">Match</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Rating and Stats */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{mentor.rating}</span>
            <span className="text-sm text-gray-500">({mentor.reviewCount} reviews)</span>
          </div>
          <div className="flex space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Users className="w-4 h-4" />
              <span>{mentor.menteeCount}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Award className="w-4 h-4" />
              <span>{mentor.successStories}</span>
            </div>
          </div>
        </div>

        {/* Bio */}
        <p className="text-sm text-gray-700 line-clamp-2 leading-relaxed">{mentor.bio}</p>

        {/* Domains */}
        <div className="flex flex-wrap gap-1">
          {mentor.domains.slice(0, 3).map((domain, index) => (
            <Badge key={index} variant="secondary" className="text-xs bg-blue-50 border-blue-200 text-blue-700">
              {domain}
            </Badge>
          ))}
          {mentor.domains.length > 3 && (
            <Badge variant="secondary" className="text-xs bg-gray-100 border-gray-200 text-gray-600">
              +{mentor.domains.length - 3} more
            </Badge>
          )}
        </div>

        {/* Session Types */}
        <div className="space-y-1">
          <div className="text-xs font-medium text-gray-700">Offers:</div>
          <div className="flex flex-wrap gap-1">
            {mentor.sessionTypes.map((type, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {type}
              </Badge>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
          >
            <User className="w-4 h-4 mr-1" />
            View Profile
          </Button>
          <Button
            size="sm"
            onClick={() => {
              const message = `Hi ${mentor.name}, I'm interested in your mentorship. I'd love to learn more about ${mentor.domains[0]}.`
              handleMentorRequest(mentor.id, message)
            }}
            className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            <MessageCircle className="w-4 h-4 mr-1" />
            Connect
          </Button>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Mentorship Hub
        </h2>
        <p className="text-gray-600">Connect with experienced alumni for career guidance and growth</p>
      </div>

      <Tabs defaultValue={user?.role === 'alumni' ? 'my-mentorships' : 'find-mentors'} className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-white shadow-sm">
          <TabsTrigger value="find-mentors" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
            <Search className="w-4 h-4 mr-2" />
            Find Mentors
          </TabsTrigger>
          <TabsTrigger value="matches" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
            <Target className="w-4 h-4 mr-2" />
            AI Matches
          </TabsTrigger>
          <TabsTrigger value="my-mentorships" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
            <Users className="w-4 h-4 mr-2" />
            {user?.role === 'alumni' ? 'My Mentees' : 'My Requests'}
          </TabsTrigger>
          <TabsTrigger value="become-mentor" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
            <GraduationCap className="w-4 h-4 mr-2" />
            Be a Mentor
          </TabsTrigger>
        </TabsList>

        {/* Find Mentors Tab */}
        <TabsContent value="find-mentors" className="space-y-6">
          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search mentors by name, company, or domain..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterDomain} onValueChange={setFilterDomain}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by domain" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Domains</SelectItem>
                <SelectItem value="software">Software Engineering</SelectItem>
                <SelectItem value="product">Product Management</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="consulting">Consulting</SelectItem>
                <SelectItem value="startup">Startup</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Mentors Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMentors.map((mentor) => (
              <MentorCard key={mentor.id} mentor={mentor} />
            ))}
          </div>
        </TabsContent>

        {/* AI Matches Tab */}
        <TabsContent value="matches" className="space-y-6">
          <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <span>AI-Powered Mentor Matching</span>
              </CardTitle>
              <CardDescription>
                Our AI analyzes your profile, interests, and goals to find the perfect mentors for you
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="space-y-6">
            {matches.map((match) => (
              <Card key={match.id} className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    {/* Mentor Info */}
                    <div className="md:col-span-2">
                      <MentorCard mentor={match.mentor} showMatchScore={true} matchScore={match.compatibility} />
                    </div>

                    {/* Match Analysis */}
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-lg mb-3">Why this match?</h4>
                        <div className="space-y-2">
                          {match.reasons.map((reason, index) => (
                            <div key={index} className="flex items-start space-x-2">
                              <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                              <span className="text-sm text-gray-700">{reason}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-100">
                        <div className="text-sm text-gray-600 mb-3">Compatibility Score</div>
                        <Progress value={match.compatibility} className="h-3" />
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                          <span>0%</span>
                          <span className="font-medium">{match.compatibility}%</span>
                          <span>100%</span>
                        </div>
                      </div>

                      <Button 
                        className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                        onClick={() => handleMentorRequest(match.mentor.id, `Hi ${match.mentor.name}, our AI suggested we'd be a great match! I'd love to connect.`)}
                      >
                        <Heart className="w-4 h-4 mr-2" />
                        Connect Now
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* My Mentorships Tab */}
        <TabsContent value="my-mentorships" className="space-y-6">
          {user?.role === 'alumni' ? (
            // Alumni view - My Mentees
            <div className="space-y-6">
              {myMentorships.map((mentee) => (
                <Card key={mentee.id} className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <Avatar className="w-16 h-16 border-4 border-white shadow-lg">
                        <AvatarImage src={mentee.avatar} />
                        <AvatarFallback className="bg-gradient-to-r from-green-500 to-teal-500 text-white text-lg">
                          {mentee.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      
                      <div className="flex-1">
                        <h3 className="font-bold text-lg">{mentee.name}</h3>
                        <p className="text-gray-600">{mentee.course} • {mentee.year}</p>
                        <p className="text-sm text-gray-500 mt-1">Goal: {mentee.goal}</p>
                        
                        <div className="flex items-center space-x-4 mt-3">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4 text-blue-500" />
                            <span className="text-sm">Next: {mentee.nextSession}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-sm">{mentee.sessionsCompleted} sessions</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-sm text-gray-600 mb-2">Progress</div>
                        <div className="w-24">
                          <Progress value={mentee.progress} className="h-2" />
                          <div className="text-center text-sm font-medium mt-1">{mentee.progress}%</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                      <Button variant="outline" size="sm" className="flex-1">
                        <MessageCircle className="w-4 h-4 mr-1" />
                        Message
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        <Calendar className="w-4 h-4 mr-1" />
                        Schedule
                      </Button>
                      <Button size="sm" className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                        <User className="w-4 h-4 mr-1" />
                        View Profile
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            // Student view - My Requests
            <div className="space-y-6">
              {myMentorships.map((request) => (
                <Card key={request.id} className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg">{request.mentorName}</h3>
                        <p className="text-gray-600">{request.company}</p>
                        <p className="text-sm text-gray-500 mt-2">Requested on {request.requestDate}</p>
                      </div>
                      <Badge 
                        variant={request.status === 'pending' ? 'secondary' : 'default'}
                        className={
                          request.status === 'pending' 
                            ? 'bg-yellow-100 text-yellow-700' 
                            : 'bg-green-100 text-green-700'
                        }
                      >
                        <Clock className="w-3 h-3 mr-1" />
                        {request.status}
                      </Badge>
                    </div>
                    
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm text-gray-600 mb-1">Your message:</div>
                      <p className="text-sm">{request.message}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Become a Mentor Tab */}
        <TabsContent value="become-mentor" className="space-y-6">
          <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <span>Become a Mentor</span>
              </CardTitle>
              <CardDescription>
                Share your experience and help the next generation of professionals
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {!mentorProfile.isAvailable ? (
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="experience">Years of Experience</Label>
                      <Input
                        id="experience"
                        placeholder="e.g., 5 years"
                        value={mentorProfile.experience}
                        onChange={(e) => setMentorProfile({...mentorProfile, experience: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="availability">Availability</Label>
                      <Select value={mentorProfile.availability} onValueChange={(value) => setMentorProfile({...mentorProfile, availability: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="When are you available?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="weekdays">Weekdays</SelectItem>
                          <SelectItem value="weekends">Weekends</SelectItem>
                          <SelectItem value="evenings">Evenings</SelectItem>
                          <SelectItem value="flexible">Flexible</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      placeholder="Tell potential mentees about your experience and what you can help with..."
                      value={mentorProfile.bio}
                      onChange={(e) => setMentorProfile({...mentorProfile, bio: e.target.value})}
                      rows={4}
                    />
                  </div>

                  <Button 
                    onClick={handleBecomeMentor}
                    className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
                  >
                    <Award className="w-4 h-4 mr-2" />
                    Start Mentoring
                  </Button>
                </div>
              ) : (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-green-700">You're now a mentor!</h3>
                    <p className="text-gray-600">Students can now send you mentorship requests.</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}