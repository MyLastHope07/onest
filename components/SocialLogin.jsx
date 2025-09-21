'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'

// Mock social login icons (you can replace with actual icons)
const GoogleIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24">
    <path fill="#0077B5" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const GitHubIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
)

export function SocialLogin({ onSocialLogin, isLoading = false, showDivider = true }) {
  const [loadingProvider, setLoadingProvider] = useState(null)

  const handleSocialAuth = async (provider) => {
    setLoadingProvider(provider)
    
    try {
      // Simulate OAuth flow
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock successful authentication response
      const mockUserData = {
        provider,
        user: {
          id: `${provider}_123456`,
          name: provider === 'google' ? 'John Smith' : provider === 'linkedin' ? 'Jane Doe' : 'Alex Johnson',
          email: `user@${provider === 'linkedin' ? 'company.com' : 'gmail.com'}`,
          avatar: null,
          verified: true
        }
      }

      if (onSocialLogin) {
        onSocialLogin(mockUserData)
      }

      toast.success(`Successfully signed in with ${provider}!`)
      
    } catch (error) {
      console.error(`${provider} auth error:`, error)
      toast.error(`Failed to sign in with ${provider}`)
    } finally {
      setLoadingProvider(null)
    }
  }

  const socialProviders = [
    {
      id: 'google',
      name: 'Google',
      icon: GoogleIcon,
      color: 'hover:bg-red-50 hover:border-red-200 border-gray-200',
      description: 'Continue with Google Account'
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: LinkedInIcon,
      color: 'hover:bg-blue-50 hover:border-blue-200 border-gray-200',
      description: 'Continue with LinkedIn Profile'
    },
    {
      id: 'github',
      name: 'GitHub',
      icon: GitHubIcon,
      color: 'hover:bg-gray-50 hover:border-gray-300 border-gray-200',
      description: 'Continue with GitHub Account'
    }
  ]

  return (
    <div className="space-y-4">
      {showDivider && (
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <Separator className="w-full" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white px-2 text-gray-500">Or continue with</span>
          </div>
        </div>
      )}

      <div className="grid gap-3">
        {socialProviders.map((provider) => {
          const Icon = provider.icon
          const isProviderLoading = loadingProvider === provider.id
          
          return (
            <Button
              key={provider.id}
              variant="outline"
              onClick={() => handleSocialAuth(provider.id)}
              disabled={isLoading || isProviderLoading}
              className={`relative h-11 transition-all duration-200 ${provider.color} ${
                isProviderLoading ? 'opacity-70' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                {isProviderLoading ? (
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300 border-t-blue-600 animate-spin" />
                ) : (
                  <Icon />
                )}
                <span className="font-medium">{provider.description}</span>
              </div>
              
              {provider.id === 'google' && (
                <Badge variant="secondary" className="absolute -top-1 -right-1 text-xs bg-green-100 text-green-700 border-green-200">
                  Popular
                </Badge>
              )}
            </Button>
          )
        })}
      </div>

      {/* Security Notice */}
      <div className="text-center">
        <p className="text-xs text-gray-500 leading-relaxed">
          By signing in, you agree to our{' '}
          <a href="#" className="text-blue-600 hover:underline">Terms of Service</a>
          {' '}and{' '}
          <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
        </p>
      </div>
    </div>
  )
}

// Enhanced Social Login Card Component
export function SocialLoginCard({ title = "Sign In", description, onSocialLogin, showTraditionalForm = true }) {
  const [showSocial, setShowSocial] = useState(true)

  return (
    <Card className="w-full max-w-md backdrop-blur-sm bg-white/90 border-0 shadow-xl">
      <CardHeader className="text-center space-y-2">
        <CardTitle className="text-2xl font-bold">{title}</CardTitle>
        {description && (
          <CardDescription>{description}</CardDescription>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {showSocial && (
          <SocialLogin 
            onSocialLogin={onSocialLogin}
            showDivider={showTraditionalForm}
          />
        )}
        
        {showTraditionalForm && (
          <div className="text-center">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setShowSocial(!showSocial)}
              className="text-blue-600 hover:text-blue-700"
            >
              {showSocial ? 'Use email instead' : 'Use social login'}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

// Quick Social Connect Component for existing users
export function QuickSocialConnect({ user, onConnect }) {
  const [connectedProviders, setConnectedProviders] = useState(new Set(['google'])) // Mock: user already has Google connected

  const handleConnect = async (provider) => {
    try {
      // Mock connection process
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      setConnectedProviders(prev => new Set([...prev, provider]))
      toast.success(`${provider} account connected successfully!`)
      
      if (onConnect) {
        onConnect(provider)
      }
    } catch (error) {
      toast.error(`Failed to connect ${provider} account`)
    }
  }

  const handleDisconnect = (provider) => {
    setConnectedProviders(prev => {
      const newSet = new Set(prev)
      newSet.delete(provider)
      return newSet
    })
    toast.success(`${provider} account disconnected`)
  }

  return (
    <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
      <CardHeader>
        <CardTitle>Connected Accounts</CardTitle>
        <CardDescription>
          Link your social accounts for easier sign-in and enhanced profile
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {[
          { id: 'google', name: 'Google', icon: GoogleIcon },
          { id: 'linkedin', name: 'LinkedIn', icon: LinkedInIcon },
          { id: 'github', name: 'GitHub', icon: GitHubIcon }
        ].map((provider) => {
          const Icon = provider.icon
          const isConnected = connectedProviders.has(provider.id)
          
          return (
            <div key={provider.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon />
                <div>
                  <div className="font-medium">{provider.name}</div>
                  <div className="text-sm text-gray-500">
                    {isConnected ? 'Connected' : 'Not connected'}
                  </div>
                </div>
              </div>
              
              <Button
                variant={isConnected ? "outline" : "default"}
                size="sm"
                onClick={() => isConnected ? handleDisconnect(provider.id) : handleConnect(provider.id)}
                className={isConnected ? 'text-red-600 hover:bg-red-50' : ''}
              >
                {isConnected ? 'Disconnect' : 'Connect'}
              </Button>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}