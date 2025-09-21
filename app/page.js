'use client'

/*
 * TESTING GUIDE:
 * 1. Search for any college (try "MSRIT", "RVCE", "PES", etc.)
 * 2. Register with any USN and details, or login with any USN/password
 * 3. Explore all tabs: Ideas, Jobs, Messages, Events, Mentorship, Create, Analytics
 * 4. For college_admin role, you'll see an additional Admin tab
 * 5. Create new startup ideas and job posts to test functionality
 * 6. All data is dummy/mock data for testing purposes
 */

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Skeleton } from '@/components/ui/skeleton'
import { toast } from 'sonner'
import { Search, GraduationCap, Building2, Users, Briefcase, Lightbulb, Heart, X, BarChart3, Plus, Eye, EyeOff, User, Settings, Edit2, Camera, Mail, Phone, MapPin, Calendar, TrendingUp, Star, MessageCircle, Bell, Menu, ChevronRight, Award, Target, Sparkles, Upload, Activity, Shield, Handshake } from 'lucide-react'
import { ChatSystem } from '@/components/ChatSystem'
import { EventManagement } from '@/components/EventManagement'
import { AdvancedAnalytics } from '@/components/AdvancedAnalytics'
import { FileUpload } from '@/components/FileUpload'
import { MentorshipSystem } from '@/components/MentorshipSystem'
import { AdminPanel } from '@/components/AdminPanel'
import { SocialLogin } from '@/components/SocialLogin'

export default function AlumniConnect() {
  // Main app state
  const [currentStep, setCurrentStep] = useState('entry') // entry, auth, dashboard, profile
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
  
  // Dashboard state with dummy data for testing
  const [dashboardData, setDashboardData] = useState({
    startupIdeas: [
      {
        id: 1,
        title: "EcoTrack - Carbon Footprint Tracker",
        description: "A mobile app that helps individuals and businesses track their carbon footprint in real-time. Features include barcode scanning for products, transportation tracking, and personalized recommendations to reduce environmental impact.",
        tags: ["sustainability", "mobile app", "AI", "environment"],
        createdAt: "2024-01-15T10:30:00Z",
        users: {
          USN: "1MS21CS001",
          profileData: {
            name: "Arjun Sharma",
            avatar: null
          }
        }
      },
      {
        id: 2,
        title: "StudyBuddy - AI-Powered Learning Assistant",
        description: "An intelligent study companion that creates personalized learning paths, generates practice questions, and provides instant doubt resolution using advanced AI. Perfect for students preparing for competitive exams.",
        tags: ["education", "AI", "machine learning", "students"],
        createdAt: "2024-01-14T15:45:00Z",
        users: {
          USN: "1MS21CS002",
          profileData: {
            name: "Priya Patel",
            avatar: null
          }
        }
      },
      {
        id: 3,
        title: "LocalMart - Hyperlocal Marketplace",
        description: "Connect local vendors with customers in their neighborhood. Features include real-time inventory, same-day delivery, and support for local businesses. Focusing on fresh produce and daily essentials.",
        tags: ["marketplace", "local business", "delivery", "community"],
        createdAt: "2024-01-13T09:20:00Z",
        users: {
          USN: "1MS21CS003",
          profileData: {
            name: "Rahul Kumar",
            avatar: null
          }
        }
      },
      {
        id: 4,
        title: "HealthSync - Telemedicine Platform",
        description: "A comprehensive telemedicine solution connecting patients with doctors, featuring appointment scheduling, prescription management, health record storage, and emergency consultation services.",
        tags: ["healthcare", "telemedicine", "web platform", "emergency"],
        createdAt: "2024-01-12T14:10:00Z",
        users: {
          USN: "1MS21CS004",
          profileData: {
            name: "Sneha Reddy",
            avatar: null
          }
        }
      },
      {
        id: 5,
        title: "SkillSwap - Peer Learning Network",
        description: "A platform where people can teach and learn skills from each other. Users can offer their expertise in exchange for learning something new, creating a barter system for knowledge sharing.",
        tags: ["education", "peer learning", "skills", "community"],
        createdAt: "2024-01-11T11:30:00Z",
        users: {
          USN: "1MS21CS005",
          profileData: {
            name: "Vikram Singh",
            avatar: null
          }
        }
      }
    ],
    jobPosts: [
      {
        id: 1,
        title: "Frontend Developer",
        description: "We're looking for a passionate Frontend Developer to join our growing team. You'll work on building responsive web applications using React, TypeScript, and modern CSS frameworks. Experience with state management and API integration is preferred.",
        company: "TechCorp Solutions",
        location: "Bangalore, India",
        skills: ["React", "TypeScript", "CSS", "JavaScript", "Redux"],
        requirements: "2+ years experience, Bachelor's degree in CS or related field",
        createdAt: "2024-01-16T08:00:00Z",
        users: {
          USN: "1MS19CS101",
          profileData: {
            name: "Amit Gupta",
            avatar: null
          }
        }
      },
      {
        id: 2,
        title: "Full Stack Developer",
        description: "Join our startup as a Full Stack Developer! You'll be working on cutting-edge projects using Node.js, React, and MongoDB. Great opportunity to work in a fast-paced environment with significant growth potential.",
        company: "InnovateLabs",
        location: "Hyderabad, India",
        skills: ["Node.js", "React", "MongoDB", "Express", "AWS"],
        requirements: "1-3 years experience, strong problem-solving skills",
        createdAt: "2024-01-15T12:30:00Z",
        users: {
          USN: "1MS18CS201",
          profileData: {
            name: "Deepika Nair",
            avatar: null
          }
        }
      },
      {
        id: 3,
        title: "Data Scientist",
        description: "Exciting opportunity for a Data Scientist to work on machine learning projects in the fintech domain. You'll be analyzing large datasets, building predictive models, and working closely with product teams.",
        company: "FinTech Innovations",
        location: "Mumbai, India",
        skills: ["Python", "Machine Learning", "SQL", "TensorFlow", "Pandas"],
        requirements: "Master's degree preferred, 2+ years ML experience",
        createdAt: "2024-01-14T16:45:00Z",
        users: {
          USN: "1MS17CS301",
          profileData: {
            name: "Rajesh Krishnan",
            avatar: null
          }
        }
      },
      {
        id: 4,
        title: "DevOps Engineer",
        description: "We need a skilled DevOps Engineer to help scale our infrastructure. You'll work with Docker, Kubernetes, AWS, and CI/CD pipelines. Perfect role for someone who loves automation and cloud technologies.",
        company: "CloudScale Systems",
        location: "Pune, India",
        skills: ["Docker", "Kubernetes", "AWS", "Jenkins", "Terraform"],
        requirements: "3+ years DevOps experience, AWS certification preferred",
        createdAt: "2024-01-13T10:15:00Z",
        users: {
          USN: "1MS16CS401",
          profileData: {
            name: "Ananya Joshi",
            avatar: null
          }
        }
      },
      {
        id: 5,
        title: "Product Manager",
        description: "Looking for a Product Manager to lead our mobile app development. You'll work with cross-functional teams, define product roadmaps, and drive user engagement strategies. Great opportunity for career growth.",
        company: "MobileFirst Inc",
        location: "Chennai, India",
        skills: ["Product Strategy", "Agile", "Analytics", "User Research", "Roadmapping"],
        requirements: "MBA preferred, 3+ years product management experience",
        createdAt: "2024-01-12T13:20:00Z",
        users: {
          USN: "1MS15CS501",
          profileData: {
            name: "Karthik Menon",
            avatar: null
          }
        }
      },
      {
        id: 6,
        title: "UI/UX Designer",
        description: "Creative UI/UX Designer needed to design intuitive and beautiful user interfaces. You'll work on web and mobile applications, conduct user research, and create design systems that scale.",
        company: "DesignHub Studio",
        location: "Bangalore, India",
        skills: ["Figma", "Adobe XD", "User Research", "Prototyping", "Design Systems"],
        requirements: "Portfolio required, 2+ years design experience",
        createdAt: "2024-01-11T09:30:00Z",
        users: {
          USN: "1MS14CS601",
          profileData: {
            name: "Meera Agarwal",
            avatar: null
          }
        }
      }
    ],
    analytics: {
      totalUsers: 1247,
      activeIdeas: 23,
      jobPostings: 15,
      connections: 89,
      monthlyGrowth: 12.5,
      topSkills: ["JavaScript", "Python", "React", "Node.js", "Machine Learning"],
      recentActivity: [
        { type: "idea", title: "New startup idea posted", time: "2 hours ago" },
        { type: "job", title: "Frontend Developer position added", time: "4 hours ago" },
        { type: "connection", title: "5 new mentor connections", time: "1 day ago" }
      ]
    }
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

  // Profile state
  const [profileData, setProfileData] = useState({})
  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [profileProgress, setProfileProgress] = useState(0)

  // Loading states
  const [loadingStates, setLoadingStates] = useState({
    dashboard: false,
    ideas: false,
    jobs: false,
    profile: false
  })

  // Mobile menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Calculate profile completion
  useEffect(() => {
    if (user) {
      const profile = user.profileData || {}
      const fields = ['name', 'bio', 'skills']
      const completedFields = fields.filter(field => profile[field] && profile[field].length > 0)
      setProfileProgress((completedFields.length / fields.length) * 100)
      setProfileData(profile)
    }
  }, [user])

  // College search functionality with dummy data for testing
  const searchColleges = async (searchTerm) => {
    if (!searchTerm.trim()) {
      setSearchResults([])
      return
    }
    
    setIsSearching(true)
    
    // Dummy college data for testing
    const dummyColleges = [
      { clusterID: "MSRIT001", name: "M.S. Ramaiah Institute of Technology" },
      { clusterID: "RVCE002", name: "R.V. College of Engineering" },
      { clusterID: "PESIT003", name: "PES Institute of Technology" },
      { clusterID: "BMSCE004", name: "B.M.S. College of Engineering" },
      { clusterID: "SJCE005", name: "Sri Jayachamarajendra College of Engineering" },
      { clusterID: "NITK006", name: "National Institute of Technology Karnataka" },
      { clusterID: "IISC007", name: "Indian Institute of Science" },
      { clusterID: "CHRIST008", name: "Christ University" },
      { clusterID: "JSSSTU009", name: "JSS Science and Technology University" },
      { clusterID: "VTU010", name: "Visvesvaraya Technological University" }
    ]
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Filter colleges based on search term
      const filteredColleges = dummyColleges.filter(college => 
        college.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        college.clusterID.toLowerCase().includes(searchTerm.toLowerCase())
      )
      
      setSearchResults(filteredColleges)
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

  // Handle authentication with dummy data for testing
  const handleAuth = async () => {
    setIsAuthLoading(true)
    
    try {
      if (authMode === 'register') {
        // Validate registration
        if (!authData.USN || !authData.gmail || !authData.password || !authData.role || !authData.name) {
          toast.error('Please fill all required fields')
          setIsAuthLoading(false)
          return
        }
        
        if (authData.password !== authData.confirmPassword) {
          toast.error('Passwords do not match')
          setIsAuthLoading(false)
          return
        }

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000))

        toast.success('Registration successful! Please login.')
        setAuthMode('login')
        setAuthData({ ...authData, password: '', confirmPassword: '' })
        
      } else {
        // Login with dummy authentication
        if (!authData.USN || !authData.password) {
          toast.error('Please enter USN and password')
          setIsAuthLoading(false)
          return
        }

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000))

        // Create dummy user based on input
        const dummyUser = {
          id: Math.random().toString(36).substr(2, 9),
          USN: authData.USN,
          gmail: authData.gmail || `${authData.USN.toLowerCase()}@example.com`,
          role: authData.role || 'student',
          clusterID: selectedCollege.clusterID,
          profileData: {
            name: authData.name || `User ${authData.USN}`,
            skills: authData.skills ? authData.skills.split(',').map(s => s.trim()).filter(Boolean) : ['JavaScript', 'React'],
            bio: authData.bio || 'Welcome to Alumni Connect! This is a demo account.',
            avatar: null
          }
        }

        setUser(dummyUser)
        setCurrentStep('dashboard')
        toast.success(`Welcome back, ${dummyUser.profileData?.name || dummyUser.USN}!`)
        
        // Load dashboard data
        await loadDashboardData(dummyUser)
      }
    } catch (error) {
      console.error('Auth error:', error)
      toast.error('Authentication failed')
    } finally {
      setIsAuthLoading(false)
    }
  }

  // Load dashboard data with dummy data for testing
  const loadDashboardData = async (currentUser) => {
    setLoadingStates(prev => ({ ...prev, dashboard: true }))
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800))
      
      // Dashboard data is already set with dummy data in useState
      // This function now just simulates the loading state
      toast.success('Dashboard data loaded successfully!')
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
      toast.error('Failed to load dashboard data')
    } finally {
      setLoadingStates(prev => ({ ...prev, dashboard: false }))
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

    // Move to next idea with animation
    if (currentStartupIndex < dashboardData.startupIdeas.length - 1) {
      setCurrentStartupIndex(currentStartupIndex + 1)
    } else {
      toast.info('No more startup ideas to explore!')
    }
  }

  // Create new startup idea with dummy data
  const handleCreateIdea = async () => {
    if (!newIdea.title || !newIdea.description) {
      toast.error('Please fill title and description')
      return
    }

    setLoadingStates(prev => ({ ...prev, ideas: true }))

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Create new idea object
      const newIdeaObj = {
        id: Date.now(),
        title: newIdea.title,
        description: newIdea.description,
        tags: newIdea.tags.split(',').map(t => t.trim()).filter(Boolean),
        createdAt: new Date().toISOString(),
        users: {
          USN: user.USN,
          profileData: user.profileData
        }
      }

      // Add to existing ideas
      setDashboardData(prev => ({
        ...prev,
        startupIdeas: [newIdeaObj, ...prev.startupIdeas]
      }))

      toast.success('Startup idea created!')
      setNewIdea({ title: '', description: '', tags: '' })
    } catch (error) {
      console.error('Create idea error:', error)
      toast.error('Failed to create idea')
    } finally {
      setLoadingStates(prev => ({ ...prev, ideas: false }))
    }
  }

  // Create new job post with dummy data
  const handleCreateJob = async () => {
    if (!newJob.title || !newJob.description) {
      toast.error('Please fill title and description')
      return
    }

    setLoadingStates(prev => ({ ...prev, jobs: true }))

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Create new job object
      const newJobObj = {
        id: Date.now(),
        title: newJob.title,
        description: newJob.description,
        company: newJob.company || 'Your Company',
        location: newJob.location || 'Remote',
        skills: newJob.skills.split(',').map(s => s.trim()).filter(Boolean),
        requirements: newJob.requirements,
        createdAt: new Date().toISOString(),
        users: {
          USN: user.USN,
          profileData: user.profileData
        }
      }

      // Add to existing job posts
      setDashboardData(prev => ({
        ...prev,
        jobPosts: [newJobObj, ...prev.jobPosts]
      }))

      toast.success('Job post created!')
      setNewJob({ title: '', description: '', company: '', location: '', skills: '', requirements: '' })
    } catch (error) {
      console.error('Create job error:', error)
      toast.error('Failed to create job post')
    } finally {
      setLoadingStates(prev => ({ ...prev, jobs: false }))
    }
  }

  // Update profile
  const handleUpdateProfile = async () => {
    setLoadingStates(prev => ({ ...prev, profile: true }))
    
    try {
      // This would be implemented with a proper API endpoint
      toast.success('Profile updated successfully!')
      setIsEditingProfile(false)
      
      // Update user state
      setUser(prev => ({
        ...prev,
        profileData: profileData
      }))
    } catch (error) {
      console.error('Profile update error:', error)
      toast.error('Failed to update profile')
    } finally {
      setLoadingStates(prev => ({ ...prev, profile: false }))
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
    setIsMobileMenuOpen(false)
    toast.success('Logged out successfully')
  }

  // Loading skeleton component
  const LoadingSkeleton = ({ lines = 3, className = '' }) => (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className="h-4 w-full" />
      ))}
    </div>
  )

  // Entry Page Component with Modern Design
  const EntryPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -right-1/2 w-96 h-96 rounded-full bg-gradient-to-br from-blue-200/30 to-purple-200/30 animate-pulse"></div>
        <div className="absolute -bottom-1/2 -left-1/2 w-96 h-96 rounded-full bg-gradient-to-br from-cyan-200/30 to-blue-200/30 animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative flex items-center justify-center min-h-screen p-4">
        <Card className="w-full max-w-md backdrop-blur-sm bg-white/80 border-0 shadow-2xl animate-in slide-in-from-bottom-4 duration-700">
          <CardHeader className="text-center space-y-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-lg opacity-30 animate-pulse"></div>
              <GraduationCap className="relative w-16 h-16 mx-auto text-blue-600 animate-in zoom-in-50 duration-1000" />
            </div>
            <div className="space-y-2">
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Alumni Connect
              </CardTitle>
              <CardDescription className="text-gray-600">
                Connect, collaborate, and grow with your alumni network
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative group">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400 transition-colors group-focus-within:text-blue-500" />
              <Input
                placeholder="Search your college..."
                value={collegeSearch}
                onChange={(e) => setCollegeSearch(e.target.value)}
                className="pl-10 transition-all duration-200 focus:ring-2 focus:ring-blue-500/20 border-gray-200 hover:border-blue-300"
              />
            </div>
            
            {isSearching && (
              <div className="text-center">
                <div className="inline-flex items-center space-x-2">
                  <div className="w-4 h-4 rounded-full bg-blue-500 animate-bounce"></div>
                  <div className="w-4 h-4 rounded-full bg-blue-500 animate-bounce delay-100"></div>
                  <div className="w-4 h-4 rounded-full bg-blue-500 animate-bounce delay-200"></div>
                </div>
                <p className="text-sm text-gray-500 mt-2">Searching colleges...</p>
              </div>
            )}
            
            {searchResults.length > 0 && (
              <div className="space-y-2 max-h-60 overflow-y-auto animate-in slide-in-from-top-2 duration-300">
                {searchResults.map((college, index) => (
                  <div
                    key={college.clusterID}
                    onClick={() => handleCollegeSelect(college)}
                    className="p-4 border rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 cursor-pointer transition-all duration-200 hover:shadow-md hover:border-blue-200 animate-in slide-in-from-left-2"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-800">{college.name}</div>
                        <div className="text-sm text-gray-500">ID: {college.clusterID}</div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {collegeSearch && !isSearching && searchResults.length === 0 && (
              <Card className="p-6 bg-gradient-to-r from-orange-50 to-red-50 border-orange-200 animate-in slide-in-from-bottom-2">
                <div className="text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-400 to-red-400 flex items-center justify-center mx-auto">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-orange-800">College not found</div>
                    <div className="text-sm text-orange-600 mt-1">
                      Ask your committee to register your college on the platform
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )

  // Auth Page Component with Modern Design
  const AuthPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-gradient-to-br from-blue-200/20 to-purple-200/20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-gradient-to-br from-cyan-200/20 to-blue-200/20 animate-pulse delay-1000"></div>
      </div>
      
      <div className="relative flex items-center justify-center min-h-screen p-4">
        <Card className="w-full max-w-lg backdrop-blur-sm bg-white/90 border-0 shadow-2xl animate-in slide-in-from-bottom-4 duration-700">
          <CardHeader className="text-center space-y-4">
            <div className="space-y-2">
              <CardTitle className="text-2xl font-bold text-gray-800">
                {authMode === 'login' ? 'Welcome Back' : 'Join Alumni Connect'}
              </CardTitle>
              <CardDescription className="flex items-center justify-center space-x-2">
                <Building2 className="w-4 h-4" />
                <span>{selectedCollege?.name}</span>
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={authMode} onValueChange={setAuthMode} className="space-y-6">
              <TabsList className="grid w-full grid-cols-2 bg-gray-100">
                <TabsTrigger value="login" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  Login
                </TabsTrigger>
                <TabsTrigger value="register" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">
                  Register
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="login" className="space-y-4 animate-in slide-in-from-right-2">
                <div className="space-y-2">
                  <Label htmlFor="usn">USN</Label>
                  <Input
                    id="usn"
                    placeholder="Enter your USN"
                    value={authData.USN}
                    onChange={(e) => setAuthData({...authData, USN: e.target.value.toUpperCase()})}
                    className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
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
                      className="pr-10 transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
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
              
              <TabsContent value="register" className="space-y-4 animate-in slide-in-from-left-2">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="reg-usn">USN *</Label>
                    <Input
                      id="reg-usn"
                      placeholder="Your USN"
                      value={authData.USN}
                      onChange={(e) => setAuthData({...authData, USN: e.target.value.toUpperCase()})}
                      className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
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
                      className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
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
                    className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="role">Role *</Label>
                  <Select value={authData.role} onValueChange={(value) => setAuthData({...authData, role: value})}>
                    <SelectTrigger className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20">
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="student">🎓 Student</SelectItem>
                      <SelectItem value="fresh_alumni">🎯 Fresh Alumni / Job Seeker</SelectItem>
                      <SelectItem value="alumni">💼 Alumni</SelectItem>
                      <SelectItem value="college_admin">⚙️ College Admin</SelectItem>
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
                    className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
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
                    className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20 resize-none"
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
                      className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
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
                      className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                </div>
              </TabsContent>
            </Tabs>
            
            <div className="flex gap-3 mt-8">
              <Button 
                variant="outline" 
                onClick={() => setCurrentStep('entry')} 
                className="flex-1 transition-all duration-200 hover:bg-gray-50"
              >
                Back
              </Button>
              <Button 
                onClick={handleAuth} 
                disabled={isAuthLoading} 
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 transform hover:scale-[1.02]"
              >
                {isAuthLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 rounded-full bg-white/30 animate-pulse"></div>
                    <span>Processing...</span>
                  </div>
                ) : (
                  authMode === 'login' ? 'Login' : 'Register'
                )}
              </Button>
            </div>

            {/* Social Login Integration */}
            <SocialLogin 
              onSocialLogin={(socialData) => {
                // Mock social login success
                const mockUser = {
                  id: socialData.user.id,
                  clusterID: selectedCollege.clusterID,
                  USN: `SOCIAL_${Date.now()}`,
                  gmail: socialData.user.email,
                  role: 'student',
                  profileData: {
                    name: socialData.user.name,
                    avatar: socialData.user.avatar
                  }
                }
                setUser(mockUser)
                setCurrentStep('dashboard')
                toast.success(`Welcome, ${mockUser.profileData.name}!`)
                loadDashboardData(mockUser)
              }}
              showDivider={true}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )

  // Profile Page Component
  const ProfilePage = () => {
    const roleDisplayNames = {
      student: 'Student',
      fresh_alumni: 'Fresh Alumni',
      alumni: 'Alumni',
      college_admin: 'College Admin'
    }

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Profile</h1>
          <Button 
            onClick={() => setIsEditingProfile(!isEditingProfile)}
            variant={isEditingProfile ? "outline" : "default"}
            className="transition-all duration-200"
          >
            {isEditingProfile ? 'Cancel' : <><Edit2 className="w-4 h-4 mr-2" /> Edit Profile</>}
          </Button>
        </div>

        <Card className="backdrop-blur-sm bg-white/90">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-6">
              {/* Avatar Section */}
              <div className="flex flex-col items-center space-y-4">
                <div className="relative group">
                  <Avatar className="w-24 h-24 border-4 border-white shadow-lg">
                    <AvatarImage src={profileData.avatar} />
                    <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-lg">
                      {(profileData.name || user?.USN || 'U').charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  {isEditingProfile && (
                    <Button 
                      size="sm" 
                      className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 rounded-full w-8 h-8 p-0 opacity-0 group-hover:opacity-100 transition-all duration-200"
                    >
                      <Camera className="w-4 h-4" />
                    </Button>
                  )}
                </div>

                {/* Profile Completion */}
                <div className="text-center space-y-2">
                  <div className="text-sm text-gray-600">Profile Completion</div>
                  <div className="relative">
                    <Progress value={profileProgress} className="w-32" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-medium">{Math.round(profileProgress)}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile Information */}
              <div className="flex-1 space-y-4">
                {isEditingProfile ? (
                  // Edit Mode
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="profile-name">Full Name</Label>
                        <Input
                          id="profile-name"
                          value={profileData.name || ''}
                          onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                          className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>USN</Label>
                        <Input value={user?.USN} disabled className="bg-gray-50" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="profile-bio">Bio</Label>
                      <Textarea
                        id="profile-bio"
                        value={profileData.bio || ''}
                        onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                        rows={3}
                        className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20 resize-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="profile-skills">Skills (comma-separated)</Label>
                      <Input
                        id="profile-skills"
                        value={Array.isArray(profileData.skills) ? profileData.skills.join(', ') : profileData.skills || ''}
                        onChange={(e) => setProfileData({...profileData, skills: e.target.value.split(',').map(s => s.trim()).filter(Boolean)})}
                        className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button 
                        onClick={handleUpdateProfile}
                        disabled={loadingStates.profile}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      >
                        {loadingStates.profile ? (
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 rounded-full bg-white/30 animate-spin border-2 border-transparent border-t-white"></div>
                            <span>Saving...</span>
                          </div>
                        ) : (
                          'Save Changes'
                        )}
                      </Button>
                      <Button variant="outline" onClick={() => setIsEditingProfile(false)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-xl font-semibold">{profileData.name || 'Name not set'}</h2>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                        <span className="flex items-center space-x-1">
                          <User className="w-4 h-4" />
                          <span>{user?.USN}</span>
                        </span>
                        <Badge variant="secondary">{roleDisplayNames[user?.role]}</Badge>
                      </div>
                    </div>

                    {profileData.bio && (
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">About</h3>
                        <p className="text-gray-600 leading-relaxed">{profileData.bio}</p>
                      </div>
                    )}

                    {profileData.skills && profileData.skills.length > 0 && (
                      <div>
                        <h3 className="font-medium text-gray-900 mb-2">Skills</h3>
                        <div className="flex flex-wrap gap-2">
                          {profileData.skills.map((skill, index) => (
                            <Badge key={index} variant="outline" className="bg-blue-50 border-blue-200 text-blue-700">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Contact</h3>
                      <div className="space-y-1 text-sm text-gray-600">
                        <div className="flex items-center space-x-2">
                          <Mail className="w-4 h-4" />
                          <span>{user?.gmail}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Building2 className="w-4 h-4" />
                          <span>{selectedCollege?.name}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Dashboard Component with Modern Design
  const Dashboard = () => {
    const roleDisplayNames = {
      student: 'Student',
      fresh_alumni: 'Fresh Alumni',
      alumni: 'Alumni',
      college_admin: 'College Admin'
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        {/* Modern Header */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      Alumni Connect
                    </h1>
                    <p className="text-xs text-gray-500">{selectedCollege?.name}</p>
                  </div>
                </div>
              </div>
              
              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-6">
                <div className="flex items-center space-x-3">
                  <Avatar className="w-8 h-8 border-2 border-white shadow-sm">
                    <AvatarImage src={user?.profileData?.avatar} />
                    <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm">
                      {(user?.profileData?.name || user?.USN || 'U').charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="text-right">
                    <div className="text-sm font-medium">{user?.profileData?.name || user?.USN}</div>
                    <Badge variant="secondary" className="text-xs">{roleDisplayNames[user?.role]}</Badge>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="w-4 h-4" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </Button>
                <Button variant="outline" onClick={handleLogout} className="transition-all duration-200 hover:bg-gray-50">
                  Logout
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                  <Menu className="w-5 h-5" />
                </Button>
              </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
              <div className="md:hidden border-t border-gray-200 py-4 animate-in slide-in-from-top-2">
                <div className="flex items-center space-x-3 mb-4">
                  <Avatar className="w-10 h-10 border-2 border-white shadow-sm">
                    <AvatarImage src={user?.profileData?.avatar} />
                    <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                      {(user?.profileData?.name || user?.USN || 'U').charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{user?.profileData?.name || user?.USN}</div>
                    <Badge variant="secondary" className="text-xs">{roleDisplayNames[user?.role]}</Badge>
                  </div>
                </div>
                <div className="flex flex-col space-y-2">
                  <Button variant="ghost" size="sm" className="justify-start">
                    <Bell className="w-4 h-4 mr-2" />
                    Notifications
                  </Button>
                  <Button variant="ghost" size="sm" className="justify-start" onClick={() => setCurrentStep('profile')}>
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </Button>
                  <Button variant="outline" size="sm" onClick={handleLogout} className="justify-start">
                    Logout
                  </Button>
                </div>
              </div>
            )}
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {currentStep === 'profile' ? (
            <ProfilePage />
          ) : (
            <Tabs defaultValue="startup" className="space-y-6">
              <TabsList className={`grid w-full ${user?.role === 'college_admin' ? 'grid-cols-8' : 'grid-cols-7'} bg-white shadow-sm`}>
                <TabsTrigger value="startup" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Ideas
                </TabsTrigger>
                <TabsTrigger value="jobs" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
                  <Briefcase className="w-4 h-4 mr-2" />
                  Jobs
                </TabsTrigger>
                <TabsTrigger value="messages" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Messages
                </TabsTrigger>
                <TabsTrigger value="events" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
                  <Calendar className="w-4 h-4 mr-2" />
                  Events
                </TabsTrigger>
                <TabsTrigger value="mentorship" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
                  <Handshake className="w-4 h-4 mr-2" />
                  Mentorship
                </TabsTrigger>
                <TabsTrigger value="create" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Create
                </TabsTrigger>
                <TabsTrigger value="analytics" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Analytics
                </TabsTrigger>
                {user?.role === 'college_admin' && (
                  <TabsTrigger value="admin" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white">
                    <Shield className="w-4 h-4 mr-2" />
                    Admin
                  </TabsTrigger>
                )}
              </TabsList>

              {/* Startup Ideas Tab */}
              <TabsContent value="startup" className="space-y-6">
                <div className="text-center space-y-2">
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Discover Startup Ideas
                  </h2>
                  <p className="text-gray-600 flex items-center justify-center space-x-2">
                    <Heart className="w-4 h-4 text-red-500" />
                    <span>Swipe right to show interest, left to pass</span>
                  </p>
                </div>
                
                {loadingStates.dashboard ? (
                  <div className="max-w-md mx-auto">
                    <Card className="backdrop-blur-sm bg-white/90">
                      <CardHeader>
                        <LoadingSkeleton lines={2} />
                      </CardHeader>
                      <CardContent>
                        <LoadingSkeleton lines={4} />
                      </CardContent>
                    </Card>
                  </div>
                ) : dashboardData.startupIdeas.length > 0 && currentStartupIndex < dashboardData.startupIdeas.length ? (
                  <div className="max-w-md mx-auto">
                    {dashboardData.startupIdeas.slice(currentStartupIndex, currentStartupIndex + 1).map((idea) => (
                      <Card key={idea.id} className="relative backdrop-blur-sm bg-white/90 shadow-xl border-0 transform transition-all duration-500 hover:scale-[1.02] animate-in slide-in-from-bottom-4">
                        <CardHeader>
                          <div className="flex justify-between items-start">
                            <div className="space-y-1">
                              <CardTitle className="text-lg flex items-center space-x-2">
                                <Sparkles className="w-5 h-5 text-yellow-500" />
                                <span>{idea.title}</span>
                              </CardTitle>
                              <CardDescription className="flex items-center space-x-1">
                                <User className="w-4 h-4" />
                                <span>By {idea.users?.profileData?.name || idea.users?.USN}</span>
                              </CardDescription>
                            </div>
                            <Badge variant="outline" className="bg-blue-50 border-blue-200 text-blue-700">
                              {new Date(idea.createdAt).toLocaleDateString()}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-gray-700 leading-relaxed">{idea.description}</p>
                          {idea.tags && idea.tags.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                              {idea.tags.map((tag, index) => (
                                <Badge key={index} variant="secondary" className="bg-purple-50 border-purple-200 text-purple-700">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          )}
                          
                          <div className="flex justify-center space-x-4 pt-4">
                            <Button
                              variant="outline"
                              size="lg"
                              onClick={() => handleStartupSwipe('left', idea)}
                              className="flex-1 transition-all duration-200 hover:bg-red-50 hover:border-red-200 hover:text-red-600"
                            >
                              <X className="w-5 h-5 mr-2" />
                              Pass
                            </Button>
                            <Button
                              size="lg"
                              onClick={() => handleStartupSwipe('right', idea)}
                              disabled={swipedIdeas.has(idea.id)}
                              className={`flex-1 transition-all duration-200 ${
                                swipedIdeas.has(idea.id) 
                                  ? 'bg-green-600 hover:bg-green-700' 
                                  : 'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600'
                              }`}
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
                  <Card className="text-center py-12 backdrop-blur-sm bg-white/90 border-0 shadow-xl animate-in slide-in-from-bottom-4">
                    <CardContent>
                      <div className="space-y-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 flex items-center justify-center mx-auto">
                          <Lightbulb className="w-8 h-8 text-gray-400" />
                        </div>
                        <div>
                          <h3 className="text-lg font-medium mb-2">No more startup ideas</h3>
                          <p className="text-gray-500">Check back later for new ideas from your network!</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Job Posts Tab */}
              <TabsContent value="jobs" className="space-y-6">
                <div className="text-center space-y-2">
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Job Opportunities
                  </h2>
                  <p className="text-gray-600">Browse jobs posted by alumni</p>
                </div>
                
                {loadingStates.dashboard ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <Card key={i} className="backdrop-blur-sm bg-white/90">
                        <CardHeader>
                          <LoadingSkeleton lines={2} />
                        </CardHeader>
                        <CardContent>
                          <LoadingSkeleton lines={3} />
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {dashboardData.jobPosts.map((job, index) => (
                      <Card key={job.id} className="backdrop-blur-sm bg-white/90 border-0 shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] animate-in slide-in-from-bottom-4" style={{ animationDelay: `${index * 100}ms` }}>
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="space-y-1 flex-1">
                              <CardTitle className="text-lg flex items-center space-x-2">
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                <span className="truncate">{job.title}</span>
                              </CardTitle>
                              <CardDescription className="flex items-center space-x-1 text-sm">
                                {job.company && (
                                  <>
                                    <Building2 className="w-3 h-3" />
                                    <span className="truncate">{job.company}</span>
                                    <span>•</span>
                                  </>
                                )}
                                <MapPin className="w-3 h-3" />
                                <span className="truncate">{job.location || 'Remote'}</span>
                              </CardDescription>
                            </div>
                            <Badge variant="outline" className="bg-green-50 border-green-200 text-green-700 ml-2">
                              New
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">{job.description}</p>
                          
                          {job.skills && job.skills.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {job.skills.slice(0, 3).map((skill, skillIndex) => (
                                <Badge key={skillIndex} variant="secondary" className="text-xs bg-blue-50 border-blue-200 text-blue-700">
                                  {skill}
                                </Badge>
                              ))}
                              {job.skills.length > 3 && (
                                <Badge variant="secondary" className="text-xs bg-gray-100 border-gray-200 text-gray-600">
                                  +{job.skills.length - 3} more
                                </Badge>
                              )}
                            </div>
                          )}
                          
                          <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                            <div className="flex items-center space-x-1">
                              <Avatar className="w-6 h-6">
                                <AvatarImage src={job.users?.profileData?.avatar} />
                                <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs">
                                  {(job.users?.profileData?.name || job.users?.USN || 'U').charAt(0).toUpperCase()}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-xs text-gray-500">
                                {job.users?.profileData?.name || job.users?.USN}
                              </span>
                            </div>
                            <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200">
                              Apply
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
                
                {!loadingStates.dashboard && dashboardData.jobPosts.length === 0 && (
                  <Card className="text-center py-12 backdrop-blur-sm bg-white/90 border-0 shadow-xl animate-in slide-in-from-bottom-4">
                    <CardContent>
                      <div className="space-y-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 flex items-center justify-center mx-auto">
                          <Briefcase className="w-8 h-8 text-gray-400" />
                        </div>
                        <div>
                          <h3 className="text-lg font-medium mb-2">No job posts yet</h3>
                          <p className="text-gray-500">Be the first to post a job opportunity!</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Create Tab */}
              <TabsContent value="create" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* File Upload Section - All Roles */}
                  <Card className="md:col-span-2 backdrop-blur-sm bg-white/90 border-0 shadow-xl animate-in slide-in-from-bottom-4">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-500 flex items-center justify-center">
                          <Upload className="w-5 h-5 text-white" />
                        </div>
                        <span>Upload & Share Files</span>
                      </CardTitle>
                      <CardDescription>
                        Share documents, presentations, or media with your alumni network
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <FileUpload 
                        onFileUpload={(file) => {
                          toast.success(`File "${file.name}" uploaded successfully!`)
                          // Here you would typically save to backend
                        }}
                        acceptedTypes={['image/', 'video/', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.']}
                        maxSize={50 * 1024 * 1024} // 50MB
                        multiple={true}
                      />
                    </CardContent>
                  </Card>
                  {/* Create Startup Idea */}
                  {(['student', 'fresh_alumni'].includes(user?.role)) && (
                    <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl animate-in slide-in-from-left-4">
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">
                            <Lightbulb className="w-5 h-5 text-white" />
                          </div>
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
                            className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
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
                            className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20 resize-none"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="idea-tags">Tags (comma-separated)</Label>
                          <Input
                            id="idea-tags"
                            placeholder="fintech, AI, mobile app..."
                            value={newIdea.tags}
                            onChange={(e) => setNewIdea({...newIdea, tags: e.target.value})}
                            className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
                          />
                        </div>
                        
                        <Button 
                          onClick={handleCreateIdea} 
                          disabled={loadingStates.ideas}
                          className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 transition-all duration-200 transform hover:scale-[1.02]"
                        >
                          {loadingStates.ideas ? (
                            <div className="flex items-center space-x-2">
                              <div className="w-4 h-4 rounded-full bg-white/30 animate-spin border-2 border-transparent border-t-white"></div>
                              <span>Creating...</span>
                            </div>
                          ) : (
                            <>
                              <Plus className="w-4 h-4 mr-2" />
                              Post Idea
                            </>
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  )}

                  {/* Create Job Post */}
                  {user?.role === 'alumni' && (
                    <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl animate-in slide-in-from-right-4">
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
                            <Briefcase className="w-5 h-5 text-white" />
                          </div>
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
                              className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="job-company">Company</Label>
                            <Input
                              id="job-company"
                              placeholder="Company name..."
                              value={newJob.company}
                              onChange={(e) => setNewJob({...newJob, company: e.target.value})}
                              className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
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
                            className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20 resize-none"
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
                              className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="job-skills">Required Skills</Label>
                            <Input
                              id="job-skills"
                              placeholder="React, Node.js..."
                              value={newJob.skills}
                              onChange={(e) => setNewJob({...newJob, skills: e.target.value})}
                              className="transition-all duration-200 focus:ring-2 focus:ring-blue-500/20"
                            />
                          </div>
                        </div>
                        
                        <Button 
                          onClick={handleCreateJob} 
                          disabled={loadingStates.jobs}
                          className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 transition-all duration-200 transform hover:scale-[1.02]"
                        >
                          {loadingStates.jobs ? (
                            <div className="flex items-center space-x-2">
                              <div className="w-4 h-4 rounded-full bg-white/30 animate-spin border-2 border-transparent border-t-white"></div>
                              <span>Creating...</span>
                            </div>
                          ) : (
                            <>
                              <Plus className="w-4 h-4 mr-2" />
                              Post Job
                            </>
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </TabsContent>

              {/* Messages Tab */}
              <TabsContent value="messages" className="space-y-6">
                <ChatSystem user={user} selectedCollege={selectedCollege} />
              </TabsContent>

              {/* Events Tab */}
              <TabsContent value="events" className="space-y-6">
                <EventManagement user={user} selectedCollege={selectedCollege} />
              </TabsContent>

              {/* Mentorship Tab */}
              <TabsContent value="mentorship" className="space-y-6">
                <MentorshipSystem user={user} selectedCollege={selectedCollege} />
              </TabsContent>

              {/* Analytics Tab - Enhanced */}
              <TabsContent value="analytics" className="space-y-6">
                <AdvancedAnalytics user={user} selectedCollege={selectedCollege} dashboardData={dashboardData} />
              </TabsContent>

              {/* Admin Tab - Only for College Admins */}
              {user?.role === 'college_admin' && (
                <TabsContent value="admin" className="space-y-6">
                  <AdminPanel user={user} selectedCollege={selectedCollege} />
                </TabsContent>
              )}
            </Tabs>
          )}
        </main>
      </div>
    )
  }

  // Main render
  return (
    <>
      {currentStep === 'entry' && <EntryPage />}
      {currentStep === 'auth' && <AuthPage />}
      {(currentStep === 'dashboard' || currentStep === 'profile') && <Dashboard />}
    </>
  )
}