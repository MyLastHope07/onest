'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { Search, GraduationCap, Building2, Users, Briefcase, Lightbulb, Heart, X, BarChart3, Plus, Eye, EyeOff } from 'lucide-react'

export default function AlumniConnect() {
  // Main app state
  const [currentStep, setCurrentStep] = useState('entry') // entry, auth, dashboard
  const [user, setUser] = useState(null)
  const [selectedCollege, setSelectedCollege] = useState(null)
  
  // Entry page state
  const [collegeSearch, setCollegeSearch] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [isSearching, setIsSearching] = useState(false)
  
  // Auth page state
  const [authMode, setAuthMode] = useState('login') // login or register
  const [authData, setAuthData] = useState({
    USN: '',
    gmail: '',
    password: '',
    confirmPassword: '',
    role: '',
    name: '',
    skills: '',
    bio: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isAuthLoading, setIsAuthLoading] = useState(false)
  
  // Dashboard state
  const [dashboardData, setDashboardData] = useState({
    startupIdeas: [],
    jobPosts: [],
    analytics: {}
  })
  const [currentStartupIndex, setCurrentStartupIndex] = useState(0)
  const [swipedIdeas, setSwipedIdeas] = useState(new Set())
  
  // Form states
  const [newIdea, setNewIdea] = useState({ title: '', description: '', tags: '' })
  const [newJob, setNewJob] = useState({ 
    title: '', 
    description: '', 
    company: '', 
    location: '', 
    skills: '', 
    requirements: '' 
  })

  // College search functionality
  const searchColleges = async (searchTerm) => {
    if (!searchTerm.trim()) {
      setSearchResults([])
      return
    }
    
    setIsSearching(true)
    try {
      const response = await fetch(`/api/colleges/search?q=${encodeURIComponent(searchTerm)}`)
      const data = await response.json()
      setSearchResults(data.data || [])
    } catch (error) {
      console.error('Search error:', error)
      toast.error('Search failed')
    } finally {
      setIsSearching(false)
    }
  }

  // Debounced search
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchColleges(collegeSearch)
    }, 300)
    return () => clearTimeout(timeoutId)
  }, [collegeSearch])

  // Handle college selection
  const handleCollegeSelect = async (college) => {
    setSelectedCollege(college)
    setCurrentStep('auth')
    toast.success(`Selected: ${college.name}`)
  }

  // Handle authentication
  const handleAuth = async () => {
    setIsAuthLoading(true)
    
    try {
      if (authMode === 'register') {
        // Validate registration
        if (!authData.USN || !authData.gmail || !authData.password || !authData.role || !authData.name) {
          toast.error('Please fill all required fields')
          return
        }
        
        if (authData.password !== authData.confirmPassword) {
          toast.error('Passwords do not match')
          return
        }

        const profileData = {
          name: authData.name,
          skills: authData.skills.split(',').map(s => s.trim()).filter(Boolean),
          bio: authData.bio
        }

        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            clusterID: selectedCollege.clusterID,
            USN: authData.USN,
            gmail: authData.gmail,
            password: authData.password,
            role: authData.role,
            profileData
          })
        })

        const data = await response.json()
        
        if (!response.ok) {
          toast.error(data.error || 'Registration failed')
          return
        }

        toast.success('Registration successful! Please login.')
        setAuthMode('login')
        setAuthData({ ...authData, password: '', confirmPassword: '' })
        
      } else {
        // Login
        if (!authData.USN || !authData.password) {
          toast.error('Please enter USN and password')
          return
        }

        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            clusterID: selectedCollege.clusterID,
            USN: authData.USN,
            password: authData.password
          })
        })

        const data = await response.json()
        
        if (!response.ok) {
          toast.error(data.error || 'Login failed')
          return
        }

        setUser(data.user)
        setCurrentStep('dashboard')
        toast.success(`Welcome back, ${data.user.profileData?.name || data.user.USN}!`)
        
        // Load dashboard data
        await loadDashboardData(data.user)
      }
    } catch (error) {
      console.error('Auth error:', error)
      toast.error('Authentication failed')
    } finally {
      setIsAuthLoading(false)
    }
  }

  // Load dashboard data
  const loadDashboardData = async (currentUser) => {
    try {
      const [startupResponse, jobResponse, analyticsResponse] = await Promise.all([
        fetch(`/api/startup-ideas?clusterID=${currentUser.clusterID}&excludeUserId=${currentUser.id}`),
        fetch(`/api/job-posts?clusterID=${currentUser.clusterID}`),
        fetch(`/api/analytics/dashboard?clusterID=${currentUser.clusterID}`)
      ])

      const [startupData, jobData, analyticsData] = await Promise.all([
        startupResponse.json(),
        jobResponse.json(), 
        analyticsResponse.json()
      ])

      setDashboardData({
        startupIdeas: startupData.data || [],
        jobPosts: jobData.data || [],
        analytics: analyticsData.data || {}
      })
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
      toast.error('Failed to load dashboard data')
    }
  }

  // Handle startup swipe
  const handleStartupSwipe = async (direction, idea) => {
    if (direction === 'right' && !swipedIdeas.has(idea.id)) {
      // Express interest
      try {
        const response = await fetch('/api/startup-ideas/interest', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            idea_id: idea.id,
            interested_user_id: user.id
          })
        })

        if (response.ok) {
          toast.success(`Interest sent for "${idea.title}"!`)
          setSwipedIdeas(prev => new Set([...prev, idea.id]))
        } else {
          const data = await response.json()
          toast.error(data.error || 'Failed to express interest')
        }
      } catch (error) {
        console.error('Interest error:', error)
        toast.error('Failed to express interest')
      }
    }

    // Move to next idea
    if (currentStartupIndex < dashboardData.startupIdeas.length - 1) {
      setCurrentStartupIndex(currentStartupIndex + 1)
    } else {
      toast.info('No more startup ideas to explore!')
    }
  }

  // Create new startup idea
  const handleCreateIdea = async () => {
    if (!newIdea.title || !newIdea.description) {
      toast.error('Please fill title and description')
      return
    }

    try {
      const response = await fetch('/api/startup-ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          owner_id: user.id,
          clusterID: user.clusterID,
          title: newIdea.title,
          description: newIdea.description,
          tags: newIdea.tags.split(',').map(t => t.trim()).filter(Boolean)
        })
      })

      if (response.ok) {
        toast.success('Startup idea created!')
        setNewIdea({ title: '', description: '', tags: '' })
        // Reload startup ideas
        await loadDashboardData(user)
      } else {
        const data = await response.json()
        toast.error(data.error || 'Failed to create idea')
      }
    } catch (error) {
      console.error('Create idea error:', error)
      toast.error('Failed to create idea')
    }
  }

  // Create new job post
  const handleCreateJob = async () => {
    if (!newJob.title || !newJob.description) {
      toast.error('Please fill title and description')
      return
    }

    try {
      const response = await fetch('/api/job-posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          alumni_id: user.id,
          clusterID: user.clusterID,
          title: newJob.title,
          description: newJob.description,
          company: newJob.company,
          location: newJob.location,
          skills: newJob.skills.split(',').map(s => s.trim()).filter(Boolean),
          requirements: newJob.requirements
        })
      })

      if (response.ok) {
        toast.success('Job post created!')
        setNewJob({ title: '', description: '', company: '', location: '', skills: '', requirements: '' })
        // Reload job posts
        await loadDashboardData(user)
      } else {
        const data = await response.json()
        toast.error(data.error || 'Failed to create job post')
      }
    } catch (error) {
      console.error('Create job error:', error)
      toast.error('Failed to create job post')
    }
  }

  // Logout function
  const handleLogout = () => {
    setUser(null)
    setCurrentStep('entry')
    setSelectedCollege(null)
    setAuthData({
      USN: '',
      gmail: '',
      password: '',
      confirmPassword: '',
      role: '',
      name: '',
      skills: '',
      bio: ''
    })
    setDashboardData({ startupIdeas: [], jobPosts: [], analytics: {} })
    setCurrentStartupIndex(0)
    setSwipedIdeas(new Set())
    toast.success('Logged out successfully')
  }

  // Entry Page Component
  const EntryPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <GraduationCap className="w-12 h-12 mx-auto text-blue-600 mb-4" />
          <CardTitle className="text-2xl">Alumni Connect</CardTitle>
          <CardDescription>Connect, collaborate, and grow with your alumni network</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search your college..."
              value={collegeSearch}
              onChange={(e) => setCollegeSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          
          {isSearching && (
            <div className="text-center text-sm text-gray-500">Searching...</div>
          )}
          
          {searchResults.length > 0 && (
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {searchResults.map((college) => (
                <div
                  key={college.clusterID}
                  onClick={() => handleCollegeSelect(college)}
                  className="p-3 border rounded-lg hover:bg-blue-50 cursor-pointer transition-colors"
                >
                  <div className="font-medium">{college.name}</div>
                  <div className="text-sm text-gray-500">ID: {college.clusterID}</div>
                </div>
              ))}
            </div>
          )}
          
          {collegeSearch && !isSearching && searchResults.length === 0 && (
            <Card className="p-4 bg-orange-50 border-orange-200">
              <div className="text-center">
                <Building2 className="w-8 h-8 mx-auto text-orange-500 mb-2" />
                <div className="font-medium text-orange-800">College not found</div>
                <div className="text-sm text-orange-600 mt-1">
                  Ask your committee to register your college on the platform
                </div>
              </div>
            </Card>
          )}
        </CardContent>
      </Card>
    </div>
  )

  // Auth Page Component
  const AuthPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">
            {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
          </CardTitle>
          <CardDescription>
            {selectedCollege?.name}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={authMode} onValueChange={setAuthMode} className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="usn">USN</Label>
                <Input
                  id="usn"
                  placeholder="Enter your USN"
                  value={authData.USN}
                  onChange={(e) => setAuthData({...authData, USN: e.target.value.toUpperCase()})}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={authData.password}
                    onChange={(e) => setAuthData({...authData, password: e.target.value})}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="register" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="reg-usn">USN *</Label>
                  <Input
                    id="reg-usn"
                    placeholder="Your USN"
                    value={authData.USN}
                    onChange={(e) => setAuthData({...authData, USN: e.target.value.toUpperCase()})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gmail">Email *</Label>
                  <Input
                    id="gmail"
                    type="email"
                    placeholder="Your email"
                    value={authData.gmail}
                    onChange={(e) => setAuthData({...authData, gmail: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  placeholder="Your full name"
                  value={authData.name}
                  onChange={(e) => setAuthData({...authData, name: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="role">Role *</Label>
                <Select value={authData.role} onValueChange={(value) => setAuthData({...authData, role: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">Student</SelectItem>
                    <SelectItem value="fresh_alumni">Fresh Alumni / Job Seeker</SelectItem>
                    <SelectItem value="alumni">Alumni</SelectItem>
                    <SelectItem value="college_admin">College Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="skills">Skills (comma-separated)</Label>
                <Input
                  id="skills"
                  placeholder="React, Node.js, Python..."
                  value={authData.skills}
                  onChange={(e) => setAuthData({...authData, skills: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell us about yourself..."
                  value={authData.bio}
                  onChange={(e) => setAuthData({...authData, bio: e.target.value})}
                  rows={3}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="reg-password">Password *</Label>
                  <Input
                    id="reg-password"
                    type="password"
                    placeholder="Create password"
                    value={authData.password}
                    onChange={(e) => setAuthData({...authData, password: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm Password *</Label>
                  <Input
                    id="confirm-password"
                    type="password"
                    placeholder="Confirm password"
                    value={authData.confirmPassword}
                    onChange={(e) => setAuthData({...authData, confirmPassword: e.target.value})}
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="flex gap-2 mt-6">
            <Button variant="outline" onClick={() => setCurrentStep('entry')} className="flex-1">
              Back
            </Button>
            <Button onClick={handleAuth} disabled={isAuthLoading} className="flex-1">
              {isAuthLoading ? 'Processing...' : (authMode === 'login' ? 'Login' : 'Register')}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  // Dashboard Component
  const Dashboard = () => {
    const roleDisplayNames = {
      student: 'Student',
      fresh_alumni: 'Fresh Alumni',
      alumni: 'Alumni',
      college_admin: 'College Admin'
    }

    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                <GraduationCap className="w-8 h-8 text-blue-600" />
                <div>
                  <h1 className="text-xl font-bold">Alumni Connect</h1>
                  <p className="text-sm text-gray-500">{selectedCollege?.name}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="font-medium">{user?.profileData?.name || user?.USN}</div>
                  <div className="text-sm text-gray-500">
                    <Badge variant="secondary">{roleDisplayNames[user?.role]}</Badge>
                  </div>
                </div>
                <Button variant="outline" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs defaultValue="startup" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="startup">Startup Ideas</TabsTrigger>
              <TabsTrigger value="jobs">Job Posts</TabsTrigger>
              <TabsTrigger value="create">Create</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            {/* Startup Ideas Tab */}
            <TabsContent value="startup" className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4">Discover Startup Ideas</h2>
                <p className="text-gray-600 mb-8">Swipe right to show interest, left to pass</p>
              </div>
              
              {dashboardData.startupIdeas.length > 0 && currentStartupIndex < dashboardData.startupIdeas.length ? (
                <div className="max-w-md mx-auto">
                  {dashboardData.startupIdeas.slice(currentStartupIndex, currentStartupIndex + 1).map((idea) => (
                    <Card key={idea.id} className="relative">
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg">{idea.title}</CardTitle>
                            <CardDescription>
                              By {idea.users?.profileData?.name || idea.users?.USN}
                            </CardDescription>
                          </div>
                          <Badge variant="outline">
                            {new Date(idea.createdAt).toLocaleDateString()}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <p className="text-gray-700">{idea.description}</p>
                        {idea.tags && idea.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {idea.tags.map((tag, index) => (
                              <Badge key={index} variant="secondary">{tag}</Badge>
                            ))}
                          </div>
                        )}
                        
                        <div className="flex justify-center space-x-4 pt-4">
                          <Button
                            variant="outline"
                            size="lg"
                            onClick={() => handleStartupSwipe('left', idea)}
                            className="flex-1"
                          >
                            <X className="w-5 h-5 mr-2" />
                            Pass
                          </Button>
                          <Button
                            size="lg"
                            onClick={() => handleStartupSwipe('right', idea)}
                            disabled={swipedIdeas.has(idea.id)}
                            className="flex-1"
                          >
                            <Heart className="w-5 h-5 mr-2" />
                            {swipedIdeas.has(idea.id) ? 'Interested!' : 'Interested'}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card className="text-center py-12">
                  <CardContent>
                    <Lightbulb className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium mb-2">No more startup ideas</h3>
                    <p className="text-gray-500">Check back later for new ideas from your network!</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Job Posts Tab */}
            <TabsContent value="jobs" className="space-y-6">
              <div className="text-center">
                <h2 className="text-2xl font-bold mb-4">Job Opportunities</h2>
                <p className="text-gray-600 mb-8">Browse jobs posted by alumni</p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {dashboardData.jobPosts.map((job) => (
                  <Card key={job.id}>
                    <CardHeader>
                      <CardTitle className="text-lg">{job.title}</CardTitle>
                      <CardDescription>
                        {job.company && `${job.company} • `}
                        {job.location || 'Location not specified'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-gray-600 line-clamp-3">{job.description}</p>
                      
                      {job.skills && job.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {job.skills.slice(0, 3).map((skill, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                          {job.skills.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{job.skills.length - 3} more
                            </Badge>
                          )}
                        </div>
                      )}
                      
                      <div className="flex justify-between items-center pt-2">
                        <span className="text-xs text-gray-500">
                          Posted by {job.users?.profileData?.name || job.users?.USN}
                        </span>
                        <Button size="sm">Apply</Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              
              {dashboardData.jobPosts.length === 0 && (
                <Card className="text-center py-12">
                  <CardContent>
                    <Briefcase className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium mb-2">No job posts yet</h3>
                    <p className="text-gray-500">Be the first to post a job opportunity!</p>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Create Tab */}
            <TabsContent value="create" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Create Startup Idea */}
                {(['student', 'fresh_alumni'].includes(user?.role)) && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Lightbulb className="w-5 h-5" />
                        <span>Post Startup Idea</span>
                      </CardTitle>
                      <CardDescription>
                        Share your innovative ideas with the community
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="idea-title">Title</Label>
                        <Input
                          id="idea-title"
                          placeholder="Your startup idea title..."
                          value={newIdea.title}
                          onChange={(e) => setNewIdea({...newIdea, title: e.target.value})}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="idea-description">Description</Label>
                        <Textarea
                          id="idea-description"
                          placeholder="Describe your startup idea..."
                          value={newIdea.description}
                          onChange={(e) => setNewIdea({...newIdea, description: e.target.value})}
                          rows={4}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="idea-tags">Tags (comma-separated)</Label>
                        <Input
                          id="idea-tags"
                          placeholder="fintech, AI, mobile app..."
                          value={newIdea.tags}
                          onChange={(e) => setNewIdea({...newIdea, tags: e.target.value})}
                        />
                      </div>
                      
                      <Button onClick={handleCreateIdea} className="w-full">
                        <Plus className="w-4 h-4 mr-2" />
                        Post Idea
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {/* Create Job Post */}
                {user?.role === 'alumni' && (
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Briefcase className="w-5 h-5" />
                        <span>Post Job</span>
                      </CardTitle>
                      <CardDescription>
                        Share job opportunities with your juniors
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="job-title">Job Title</Label>
                          <Input
                            id="job-title"
                            placeholder="Software Engineer..."
                            value={newJob.title}
                            onChange={(e) => setNewJob({...newJob, title: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="job-company">Company</Label>
                          <Input
                            id="job-company"
                            placeholder="Company name..."
                            value={newJob.company}
                            onChange={(e) => setNewJob({...newJob, company: e.target.value})}
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="job-description">Description</Label>
                        <Textarea
                          id="job-description"
                          placeholder="Job description..."
                          value={newJob.description}
                          onChange={(e) => setNewJob({...newJob, description: e.target.value})}
                          rows={3}
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="job-location">Location</Label>
                          <Input
                            id="job-location"
                            placeholder="Bangalore, India"
                            value={newJob.location}
                            onChange={(e) => setNewJob({...newJob, location: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="job-skills">Required Skills</Label>
                          <Input
                            id="job-skills"
                            placeholder="React, Node.js..."
                            value={newJob.skills}
                            onChange={(e) => setNewJob({...newJob, skills: e.target.value})}
                          />
                        </div>
                      </div>
                      
                      <Button onClick={handleCreateJob} className="w-full">
                        <Plus className="w-4 h-4 mr-2" />
                        Post Job
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-4">Analytics Dashboard</h2>
                <p className="text-gray-600">Overview of your college network activity</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <Users className="w-8 h-8 text-blue-500" />
                      <div>
                        <div className="text-2xl font-bold">{dashboardData.analytics.totalUsers || 0}</div>
                        <div className="text-sm text-gray-500">Total Users</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <Lightbulb className="w-8 h-8 text-yellow-500" />
                      <div>
                        <div className="text-2xl font-bold">{dashboardData.analytics.totalIdeas || 0}</div>
                        <div className="text-sm text-gray-500">Startup Ideas</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <Briefcase className="w-8 h-8 text-green-500" />
                      <div>
                        <div className="text-2xl font-bold">{dashboardData.analytics.totalJobs || 0}</div>
                        <div className="text-sm text-gray-500">Job Posts</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-2">
                      <Heart className="w-8 h-8 text-red-500" />
                      <div>
                        <div className="text-2xl font-bold">{dashboardData.analytics.totalInterests || 0}</div>
                        <div className="text-sm text-gray-500">Connections Made</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    )
  }

  // Main render
  return (
    <>
      {currentStep === 'entry' && <EntryPage />}
      {currentStep === 'auth' && <AuthPage />}
      {currentStep === 'dashboard' && <Dashboard />}
    </>
  )
}