'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Users, TrendingUp, Activity, Calendar, Lightbulb, Briefcase, Heart, MessageCircle, Eye, Target, Award, Clock } from 'lucide-react'

export function AdvancedAnalytics({ user, selectedCollege, dashboardData }) {
  const [timeRange, setTimeRange] = useState('30d')
  const [selectedMetric, setSelectedMetric] = useState('overview')
  const [analyticsData, setAnalyticsData] = useState({})

  useEffect(() => {
    loadAdvancedAnalytics()
  }, [timeRange])

  const loadAdvancedAnalytics = () => {
    // Mock advanced analytics data
    const mockData = {
      overview: {
        totalUsers: dashboardData.analytics?.totalUsers || 0,
        activeUsers: Math.floor((dashboardData.analytics?.totalUsers || 0) * 0.65),
        newUsersThisMonth: Math.floor((dashboardData.analytics?.totalUsers || 0) * 0.15),
        engagementRate: 78
      },
      userGrowth: [
        { month: 'Jan', users: 120, active: 85 },
        { month: 'Feb', users: 145, active: 102 },
        { month: 'Mar', users: 165, active: 118 },
        { month: 'Apr', users: 189, active: 134 },
        { month: 'May', users: 210, active: 148 },
        { month: 'Jun', users: 235, active: 165 }
      ],
      contentStats: {
        startupIdeas: {
          total: dashboardData.analytics?.totalIdeas || 0,
          thisMonth: Math.floor((dashboardData.analytics?.totalIdeas || 0) * 0.3),
          avgInterests: 3.4,
          topCategories: [
            { name: 'Fintech', count: 12, percentage: 35 },
            { name: 'EdTech', count: 8, percentage: 24 },
            { name: 'HealthTech', count: 6, percentage: 18 },
            { name: 'AI/ML', count: 5, percentage: 15 },
            { name: 'E-commerce', count: 3, percentage: 8 }
          ]
        },
        jobPosts: {
          total: dashboardData.analytics?.totalJobs || 0,
          thisMonth: Math.floor((dashboardData.analytics?.totalJobs || 0) * 0.4),
          avgApplications: 12.7,
          topCompanies: [
            { name: 'Google', count: 5, percentage: 25 },
            { name: 'Microsoft', count: 4, percentage: 20 },
            { name: 'Amazon', count: 3, percentage: 15 },
            { name: 'Flipkart', count: 3, percentage: 15 },
            { name: 'Others', count: 5, percentage: 25 }
          ]
        }
      },
      engagement: {
        totalConnections: dashboardData.analytics?.totalInterests || 0,
        messagesExchanged: 1247,
        eventsAttended: 89,
        profileViews: 2156,
        dailyActiveUsers: [
          { day: 'Mon', users: 45 },
          { day: 'Tue', users: 52 },
          { day: 'Wed', users: 48 },
          { day: 'Thu', users: 58 },
          { day: 'Fri', users: 62 },
          { day: 'Sat', users: 35 },
          { day: 'Sun', users: 28 }
        ]
      },
      roleDistribution: [
        { role: 'Students', count: 120, percentage: 45, color: 'bg-blue-500' },
        { role: 'Alumni', count: 85, percentage: 32, color: 'bg-green-500' },
        { role: 'Fresh Alumni', count: 45, percentage: 17, color: 'bg-orange-500' },
        { role: 'Admin', count: 15, percentage: 6, color: 'bg-purple-500' }
      ],
      topPerformers: {
        mostActiveUsers: [
          { name: 'Rajesh Kumar', role: 'alumni', activity: 95, avatar: null },
          { name: 'Priya Sharma', role: 'student', activity: 87, avatar: null },
          { name: 'Amit Patel', role: 'fresh_alumni', activity: 82, avatar: null }
        ],
        topIdeas: [
          { title: 'AI-Powered Study Assistant', interests: 23, author: 'Sarah Khan' },
          { title: 'Sustainable Food Delivery', interests: 19, author: 'Vikram Singh' },
          { title: 'Virtual Career Fair', interests: 17, author: 'Neha Gupta' }
        ]
      }
    }

    setAnalyticsData(mockData)
  }

  const MetricCard = ({ title, value, change, icon: Icon, color = "blue" }) => (
    <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
            {change && (
              <div className={`flex items-center space-x-1 mt-1 ${change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                <TrendingUp className="w-3 h-3" />
                <span className="text-xs">
                  {change >= 0 ? '+' : ''}{change}% this month
                </span>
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

  const SimpleChart = ({ data, type = 'bar' }) => {
    const maxValue = Math.max(...(data?.map(item => item.count || item.users || item.value || 0) || [1]))
    
    return (
      <div className="space-y-3">
        {data?.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium">{item.name || item.month || item.day || item.title}</span>
              <span className="text-sm text-gray-600">{item.count || item.users || item.value || 0}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500`}
                style={{ width: `${((item.count || item.users || item.value || 0) / maxValue) * 100}%` }}
              ></div>
            </div>
            {item.percentage && (
              <span className="text-xs text-gray-500">{item.percentage}%</span>
            )}
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header with Time Range Selector */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Advanced Analytics
          </h2>
          <p className="text-gray-600">{selectedCollege?.name} Network Insights</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 3 months</SelectItem>
            <SelectItem value="1y">Last year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-white shadow-sm">
          <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
            Overview
          </TabsTrigger>
          <TabsTrigger value="users" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
            Users
          </TabsTrigger>
          <TabsTrigger value="content" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
            Content
          </TabsTrigger>
          <TabsTrigger value="engagement" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white">
            Engagement
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard
              title="Total Users"
              value={analyticsData.overview?.totalUsers || 0}
              change={12}
              icon={Users}
              color="blue"
            />
            <MetricCard
              title="Active Users"
              value={analyticsData.overview?.activeUsers || 0}
              change={8}
              icon={Activity}
              color="green"
            />
            <MetricCard
              title="New This Month"
              value={analyticsData.overview?.newUsersThisMonth || 0}
              change={15}
              icon={TrendingUp}
              color="orange"
            />
            <MetricCard
              title="Engagement Rate"
              value={`${analyticsData.overview?.engagementRate || 0}%`}
              change={5}
              icon={Target}
              color="purple"
            />
          </div>

          {/* Role Distribution */}
          <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="w-5 h-5 text-blue-600" />
                <span>User Distribution by Role</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.roleDistribution?.map((role, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{role.role}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">{role.count} users</span>
                        <Badge variant="secondary">{role.percentage}%</Badge>
                      </div>
                    </div>
                    <Progress value={role.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* User Growth Chart */}
            <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <span>User Growth Trend</span>
                </CardTitle>
                <CardDescription>Monthly growth over the last 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <SimpleChart data={analyticsData.userGrowth} />
              </CardContent>
            </Card>

            {/* Top Performers */}
            <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-yellow-600" />
                  <span>Most Active Users</span>
                </CardTitle>
                <CardDescription>Based on platform engagement</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {analyticsData.topPerformers?.mostActiveUsers?.map((user, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{user.name}</div>
                      <div className="text-sm text-gray-600 capitalize">{user.role}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">{user.activity}%</div>
                      <div className="text-xs text-gray-500">Activity</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Content Tab */}
        <TabsContent value="content" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Startup Ideas Analytics */}
            <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lightbulb className="w-5 h-5 text-yellow-600" />
                  <span>Startup Ideas</span>
                </CardTitle>
                <CardDescription>Content performance and categories</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-700">
                      {analyticsData.contentStats?.startupIdeas?.total || 0}
                    </div>
                    <div className="text-sm text-yellow-600">Total Ideas</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-700">
                      {analyticsData.contentStats?.startupIdeas?.avgInterests || 0}
                    </div>
                    <div className="text-sm text-green-600">Avg. Interests</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Top Categories</h4>
                  <SimpleChart data={analyticsData.contentStats?.startupIdeas?.topCategories} />
                </div>
              </CardContent>
            </Card>

            {/* Job Posts Analytics */}
            <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Briefcase className="w-5 h-5 text-green-600" />
                  <span>Job Opportunities</span>
                </CardTitle>
                <CardDescription>Job posting trends and companies</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-700">
                      {analyticsData.contentStats?.jobPosts?.total || 0}
                    </div>
                    <div className="text-sm text-blue-600">Total Jobs</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-700">
                      {analyticsData.contentStats?.jobPosts?.avgApplications || 0}
                    </div>
                    <div className="text-sm text-purple-600">Avg. Applications</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Top Companies</h4>
                  <SimpleChart data={analyticsData.contentStats?.jobPosts?.topCompanies} />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Top Performing Ideas */}
          <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-red-600" />
                <span>Most Popular Ideas</span>
              </CardTitle>
              <CardDescription>Ideas with highest interest rates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {analyticsData.topPerformers?.topIdeas?.map((idea, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{idea.title}</div>
                      <div className="text-sm text-gray-600">by {idea.author}</div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center space-x-1">
                        <Heart className="w-4 h-4 text-red-500" />
                        <span className="text-sm font-medium">{idea.interests}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Engagement Tab */}
        <TabsContent value="engagement" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <MetricCard
              title="Total Connections"
              value={analyticsData.engagement?.totalConnections || 0}
              change={18}
              icon={Heart}
              color="red"
            />
            <MetricCard
              title="Messages Sent"
              value={analyticsData.engagement?.messagesExchanged || 0}
              change={25}
              icon={MessageCircle}
              color="blue"
            />
            <MetricCard
              title="Events Attended"
              value={analyticsData.engagement?.eventsAttended || 0}
              change={12}
              icon={Calendar}
              color="green"
            />
            <MetricCard
              title="Profile Views"
              value={analyticsData.engagement?.profileViews || 0}
              change={8}
              icon={Eye}
              color="purple"
            />
          </div>

          {/* Daily Active Users Chart */}
          <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="w-5 h-5 text-blue-600" />
                <span>Daily Active Users</span>
              </CardTitle>
              <CardDescription>User activity throughout the week</CardDescription>
            </CardHeader>
            <CardContent>
              <SimpleChart data={analyticsData.engagement?.dailyActiveUsers} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}