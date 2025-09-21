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
import { Separator } from '@/components/ui/separator'
import { 
  Shield, 
  Users, 
  Settings, 
  Ban, 
  CheckCircle, 
  AlertTriangle, 
  Flag, 
  Eye,
  Edit2,
  Trash2,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  BarChart3,
  Calendar,
  MessageCircle,
  Star,
  Target,
  TrendingUp,
  Activity,
  AlertCircle,
  Mail,
  Bell
} from 'lucide-react'
import { toast } from 'sonner'

export function AdminPanel({ user, selectedCollege }) {
  const [users, setUsers] = useState([])
  const [content, setContent] = useState([])
  const [reports, setReports] = useState([])
  const [systemStats, setSystemStats] = useState({})
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [selectedUser, setSelectedUser] = useState(null)

  // Check if user has admin access
  if (user?.role !== 'college_admin') {
    return (
      <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
        <CardContent className="p-12 text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto">
              <Shield className="w-8 h-8 text-red-500" />
            </div>
            <div>
              <h3 className="text-lg font-medium text-red-800">Access Denied</h3>
              <p className="text-red-600">You need admin privileges to access this panel.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  useEffect(() => {
    loadAdminData()
  }, [])

  const loadAdminData = () => {
    // Mock admin data
    setUsers([
      {
        id: '1',
        name: 'Rajesh Kumar',
        email: 'rajesh@gmail.com',
        USN: '1RV19CS001',
        role: 'alumni',
        status: 'active',
        joinDate: '2023-01-15',
        lastActive: '2025-01-30',
        profileComplete: 95,
        contributionScore: 187,
        reportsCount: 0,
        avatar: null
      },
      {
        id: '2',
        name: 'Priya Sharma',
        email: 'priya@gmail.com', 
        USN: '1RV20CS045',
        role: 'student',
        status: 'active',
        joinDate: '2023-08-20',
        lastActive: '2025-01-29',
        profileComplete: 78,
        contributionScore: 92,
        reportsCount: 0,
        avatar: null
      },
      {
        id: '3',
        name: 'Spam User',
        email: 'spam@example.com',
        USN: '1RV21CS999',
        role: 'student',
        status: 'suspended',
        joinDate: '2024-12-01',
        lastActive: '2025-01-15',
        profileComplete: 20,
        contributionScore: -15,
        reportsCount: 5,
        avatar: null
      }
    ])

    setContent([
      {
        id: '1',
        type: 'startup_idea',
        title: 'AI-Powered Study Assistant',
        author: 'Sarah Khan',
        status: 'approved',
        createdDate: '2025-01-28',
        reportsCount: 0,
        engagementScore: 234
      },
      {
        id: '2',
        type: 'job_post',
        title: 'Software Engineer at Google',
        author: 'Rajesh Kumar',
        status: 'approved',
        createdDate: '2025-01-27',
        reportsCount: 0,
        engagementScore: 156
      },
      {
        id: '3',
        type: 'startup_idea',
        title: 'Suspicious Content Title',
        author: 'Spam User',
        status: 'flagged',
        createdDate: '2025-01-25',
        reportsCount: 3,
        engagementScore: 5
      }
    ])

    setReports([
      {
        id: '1',
        type: 'inappropriate_content',
        targetType: 'startup_idea',
        targetId: '3',
        targetTitle: 'Suspicious Content Title',
        reportedBy: 'John Doe',
        reason: 'Spam/Promotional content',
        status: 'pending',
        createdDate: '2025-01-29',
        description: 'This post appears to be promotional spam with no real value.'
      },
      {
        id: '2',
        type: 'user_behavior',
        targetType: 'user',
        targetId: '3',
        targetTitle: 'Spam User',
        reportedBy: 'Jane Smith',
        reason: 'Harassment',
        status: 'resolved',
        createdDate: '2025-01-28',
        description: 'User was sending inappropriate messages to multiple users.'
      }
    ])

    setSystemStats({
      totalUsers: 1247,
      activeUsers: 892,
      totalContent: 2156,
      pendingReports: 8,
      flaggedContent: 12,
      systemUptime: 99.9,
      averageResponseTime: 245,
      storageUsed: 67
    })
  }

  const handleUserAction = (userId, action) => {
    setUsers(prev => prev.map(user => {
      if (user.id === userId) {
        switch (action) {
          case 'suspend':
            toast.success(`User ${user.name} suspended`)
            return { ...user, status: 'suspended' }
          case 'activate':
            toast.success(`User ${user.name} activated`)
            return { ...user, status: 'active' }
          case 'ban':
            toast.success(`User ${user.name} banned`)
            return { ...user, status: 'banned' }
          default:
            return user
        }
      }
      return user
    }))
  }

  const handleContentAction = (contentId, action) => {
    setContent(prev => prev.map(item => {
      if (item.id === contentId) {
        switch (action) {
          case 'approve':
            toast.success(`Content approved`)
            return { ...item, status: 'approved' }
          case 'flag':
            toast.success(`Content flagged for review`)
            return { ...item, status: 'flagged' }
          case 'remove':
            toast.success(`Content removed`)
            return { ...item, status: 'removed' }
          default:
            return item
        }
      }
      return item
    }))
  }

  const handleReportAction = (reportId, action) => {
    setReports(prev => prev.map(report => {
      if (report.id === reportId) {
        const newStatus = action === 'resolve' ? 'resolved' : 'dismissed'
        toast.success(`Report ${newStatus}`)
        return { ...report, status: newStatus }
      }
      return report
    }))
  }

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.USN.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === 'all' || user.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const StatCard = ({ title, value, change, icon: Icon, color = "blue" }) => (
    <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
            {change && (
              <div className={`flex items-center space-x-1 mt-1 ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                <TrendingUp className="w-3 h-3" />
                <span className="text-xs">{change >= 0 ? '+' : ''}{change}%</span>
              </div>
            )}
          </div>
          <div className={`w-12 h-12 rounded-full bg-gradient-to-r from-${color}-500 to-${color}-600 flex items-center justify-center`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  )

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          Admin Panel
        </h2>
        <p className="text-gray-600">{selectedCollege?.name} - System Management</p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-white shadow-sm">
          <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white">
            <BarChart3 className="w-4 h-4 mr-2" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="users" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white">
            <Users className="w-4 h-4 mr-2" />
            Users
          </TabsTrigger>
          <TabsTrigger value="content" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white">
            <MessageCircle className="w-4 h-4 mr-2" />
            Content
          </TabsTrigger>
          <TabsTrigger value="reports" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white">
            <Flag className="w-4 h-4 mr-2" />
            Reports
          </TabsTrigger>
          <TabsTrigger value="settings" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* System Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Users"
              value={systemStats.totalUsers?.toLocaleString() || 0}
              change={12}
              icon={Users}
              color="blue"
            />
            <StatCard
              title="Active Users"
              value={systemStats.activeUsers?.toLocaleString() || 0}
              change={8}
              icon={Activity}
              color="green"
            />
            <StatCard
              title="Total Content"
              value={systemStats.totalContent?.toLocaleString() || 0}
              change={15}
              icon={MessageCircle}
              color="purple"
            />
            <StatCard
              title="Pending Reports"
              value={systemStats.pendingReports || 0}
              change={-5}
              icon={Flag}
              color="red"
            />
          </div>

          {/* System Health */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="w-5 h-5 text-green-600" />
                  <span>System Health</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">System Uptime</span>
                    <span className="text-sm font-medium">{systemStats.systemUptime}%</span>
                  </div>
                  <Progress value={systemStats.systemUptime} className="h-2" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Storage Used</span>
                    <span className="text-sm font-medium">{systemStats.storageUsed}%</span>
                  </div>
                  <Progress value={systemStats.storageUsed} className="h-2" />
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm">Avg Response Time</span>
                  <span className="text-sm font-medium">{systemStats.averageResponseTime}ms</span>
                </div>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  <span>Recent Alerts</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-3 p-3 bg-red-50 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-red-500 mt-0.5" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-red-800">High Report Volume</div>
                    <div className="text-xs text-red-600">8 reports in the last hour</div>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-3 bg-yellow-50 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-yellow-500 mt-0.5" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-yellow-800">Storage Warning</div>
                    <div className="text-xs text-yellow-600">Storage usage at 67%</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Users Management Tab */}
        <TabsContent value="users" className="space-y-6">
          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search users by name, email, or USN..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
                <SelectItem value="banned">Banned</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Users List */}
          <div className="space-y-4">
            {filteredUsers.map((user) => (
              <Card key={user.id} className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <Avatar className="w-16 h-16 border-4 border-white shadow-lg">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-lg">
                        {user.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h3 className="font-bold text-lg">{user.name}</h3>
                        <Badge 
                          variant={user.status === 'active' ? 'default' : 'secondary'}
                          className={
                            user.status === 'active' 
                              ? 'bg-green-100 text-green-700' 
                              : user.status === 'suspended'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                          }
                        >
                          {user.status}
                        </Badge>
                        {user.reportsCount > 0 && (
                          <Badge variant="destructive">
                            {user.reportsCount} reports
                          </Badge>
                        )}
                      </div>
                      
                      <div className="text-sm text-gray-600 space-y-1">
                        <div>Email: {user.email} • USN: {user.USN}</div>
                        <div>Role: {user.role} • Joined: {user.joinDate}</div>
                        <div>Last active: {user.lastActive} • Score: {user.contributionScore}</div>
                      </div>

                      <div className="mt-2">
                        <div className="flex items-center space-x-2 text-sm">
                          <span>Profile: {user.profileComplete}%</span>
                          <div className="w-24">
                            <Progress value={user.profileComplete} className="h-1" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col space-y-2">
                      {user.status === 'active' ? (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleUserAction(user.id, 'suspend')}
                            className="text-yellow-600 hover:bg-yellow-50"
                          >
                            <Ban className="w-4 h-4 mr-1" />
                            Suspend
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleUserAction(user.id, 'ban')}
                            className="text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Ban
                          </Button>
                        </>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleUserAction(user.id, 'activate')}
                          className="text-green-600 hover:bg-green-50"
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Activate
                        </Button>
                      )}
                      
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-1" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Content Moderation Tab */}
        <TabsContent value="content" className="space-y-6">
          <div className="space-y-4">
            {content.map((item) => (
              <Card key={item.id} className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="font-bold text-lg">{item.title}</h3>
                        <Badge variant="outline" className="bg-blue-50 text-blue-700">
                          {item.type.replace('_', ' ')}
                        </Badge>
                        <Badge 
                          variant={item.status === 'approved' ? 'default' : 'secondary'}
                          className={
                            item.status === 'approved' 
                              ? 'bg-green-100 text-green-700'
                              : item.status === 'flagged'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }
                        >
                          {item.status}
                        </Badge>
                      </div>
                      
                      <div className="text-sm text-gray-600">
                        <div>By: {item.author} • Created: {item.createdDate}</div>
                        <div>Engagement Score: {item.engagementScore} • Reports: {item.reportsCount}</div>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      {item.status !== 'approved' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleContentAction(item.id, 'approve')}
                          className="text-green-600 hover:bg-green-50"
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Approve
                        </Button>
                      )}
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleContentAction(item.id, 'flag')}
                        className="text-yellow-600 hover:bg-yellow-50"
                      >
                        <Flag className="w-4 h-4 mr-1" />
                        Flag
                      </Button>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleContentAction(item.id, 'remove')}
                        className="text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports" className="space-y-6">
          <div className="space-y-4">
            {reports.map((report) => (
              <Card key={report.id} className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg">{report.targetTitle}</h3>
                        <div className="text-sm text-gray-600">
                          <div>Reported by: {report.reportedBy} • {report.createdDate}</div>
                          <div>Reason: {report.reason}</div>
                        </div>
                      </div>
                      
                      <Badge 
                        variant={report.status === 'pending' ? 'secondary' : 'default'}
                        className={
                          report.status === 'pending' 
                            ? 'bg-yellow-100 text-yellow-700'
                            : report.status === 'resolved'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }
                      >
                        {report.status}
                      </Badge>
                    </div>
                    
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm font-medium mb-1">Description:</div>
                      <p className="text-sm text-gray-700">{report.description}</p>
                    </div>

                    {report.status === 'pending' && (
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          onClick={() => handleReportAction(report.id, 'resolve')}
                          className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                        >
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Resolve
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReportAction(report.id, 'dismiss')}
                        >
                          Dismiss
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
              <CardHeader>
                <CardTitle>College Settings</CardTitle>
                <CardDescription>Manage college-specific configurations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>College Name</Label>
                  <Input value={selectedCollege?.name || ''} />
                </div>
                
                <div className="space-y-2">
                  <Label>USN Pattern</Label>
                  <Input placeholder="e.g., 1RV[0-9]{2}[A-Z]{2}[0-9]{3}" />
                </div>
                
                <Button className="w-full">Save Settings</Button>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
                <CardDescription>Configure system notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Email notifications for reports</Label>
                  <Button variant="outline" size="sm">Enable</Button>
                </div>
                
                <div className="flex items-center justify-between">
                  <Label>Daily summary reports</Label>
                  <Button variant="outline" size="sm">Enable</Button>
                </div>
                
                <div className="flex items-center justify-between">
                  <Label>System health alerts</Label>
                  <Button variant="outline" size="sm">Enable</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}