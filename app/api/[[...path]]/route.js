import { NextResponse } from 'next/server'
import { supabase, initializeDatabase, searchColleges, getCollegeByClusterID, createUser, getUserByClusterUSN, getStartupIdeas, createStartupIdea, createInterest, getJobPosts, createJobPost, incrementLoginAttempts } from '../../../lib/supabase.js'
import { createOTP, verifyOTP, checkLoginAttempts, incrementLoginAttempts as redisIncrementLoginAttempts, resetLoginAttempts } from '../../../lib/redis.js'
import { sendInterestNotification, sendLoginAlert } from '../../../lib/email.js'
import { v4 as uuidv4 } from 'uuid'
import bcrypt from 'bcryptjs'

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': process.env.CORS_ORIGINS || '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}

function handleCORS(response) {
  Object.entries(corsHeaders).forEach(([key, value]) => {
    response.headers.set(key, value)
  })
  return response
}

// Initialize database on startup
initializeDatabase()

export async function OPTIONS() {
  return handleCORS(new NextResponse(null, { status: 200 }))
}

export async function GET(request, { params }) {
  const { path = [] } = params
  const endpoint = path.join('/')
  const url = new URL(request.url)
  const searchParams = url.searchParams

  try {
    switch (endpoint) {
      case 'colleges/search':
        const searchTerm = searchParams.get('q') || ''
        if (!searchTerm) {
          return handleCORS(NextResponse.json({ data: [] }))
        }
        const colleges = await searchColleges(searchTerm)
        return handleCORS(NextResponse.json({ data: colleges }))

      case 'colleges':
        const { data: allColleges } = await supabase
          .from('colleges')
          .select('*')
          .order('name')
        return handleCORS(NextResponse.json({ data: allColleges || [] }))

      case 'startup-ideas':
        const clusterID = searchParams.get('clusterID')
        const excludeUserId = searchParams.get('excludeUserId')
        if (!clusterID) {
          return handleCORS(NextResponse.json({ error: 'ClusterID required' }, { status: 400 }))
        }
        const ideas = await getStartupIdeas(clusterID, excludeUserId)
        return handleCORS(NextResponse.json({ data: ideas }))

      case 'job-posts':
        const jobClusterID = searchParams.get('clusterID')
        if (!jobClusterID) {
          return handleCORS(NextResponse.json({ error: 'ClusterID required' }, { status: 400 }))
        }
        const jobs = await getJobPosts(jobClusterID)
        return handleCORS(NextResponse.json({ data: jobs }))

      case 'analytics/dashboard':
        const analyticsClusterID = searchParams.get('clusterID')
        if (!analyticsClusterID) {
          return handleCORS(NextResponse.json({ error: 'ClusterID required' }, { status: 400 }))
        }
        
        // Get counts for dashboard analytics
        const [usersResult, jobsResult, ideasResult, interestsResult] = await Promise.all([
          supabase.from('users').select('id', { count: 'exact' }).eq('clusterID', analyticsClusterID),
          supabase.from('job_posts').select('id', { count: 'exact' }).eq('clusterID', analyticsClusterID),
          supabase.from('startup_ideas').select('id', { count: 'exact' }).eq('clusterID', analyticsClusterID),
          supabase.from('idea_interest').select('id', { count: 'exact' })
        ])

        return handleCORS(NextResponse.json({
          data: {
            totalUsers: usersResult.count || 0,
            totalJobs: jobsResult.count || 0,
            totalIdeas: ideasResult.count || 0,
            totalInterests: interestsResult.count || 0
          }
        }))

      default:
        return handleCORS(NextResponse.json({ error: 'Endpoint not found' }, { status: 404 }))
    }
  } catch (error) {
    console.error('GET Error:', error)
    return handleCORS(NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 }))
  }
}

export async function POST(request, { params }) {
  const { path = [] } = params
  const endpoint = path.join('/')
  const body = await request.json()

  try {
    switch (endpoint) {
      case 'auth/validate-college':
        const { collegeName } = body
        if (!collegeName) {
          return handleCORS(NextResponse.json({ error: 'College name required' }, { status: 400 }))
        }

        const colleges = await searchColleges(collegeName)
        if (colleges.length === 0) {
          // Log attempt for missing college
          await incrementLoginAttempts(collegeName)
          return handleCORS(NextResponse.json({ 
            found: false, 
            message: 'College not found. Contact your committee to register.' 
          }))
        }

        return handleCORS(NextResponse.json({ 
          found: true, 
          college: colleges[0]
        }))

      case 'auth/register':
        const { clusterID, USN, gmail, password, role, profileData } = body
        
        if (!clusterID || !USN || !gmail || !password || !role) {
          return handleCORS(NextResponse.json({ error: 'All fields required' }, { status: 400 }))
        }

        // Validate USN format against college regex
        const college = await getCollegeByClusterID(clusterID)
        if (!college) {
          return handleCORS(NextResponse.json({ error: 'Invalid college cluster' }, { status: 400 }))
        }

        const regex = new RegExp(college.regex)
        if (!regex.test(USN)) {
          return handleCORS(NextResponse.json({ error: 'Invalid USN format for this college' }, { status: 400 }))
        }

        // Check if user already exists
        const existingUser = await getUserByClusterUSN(clusterID, USN)
        if (existingUser) {
          return handleCORS(NextResponse.json({ error: 'User already registered' }, { status: 409 }))
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Create user
        const newUser = await createUser({
          id: uuidv4(),
          clusterID,
          USN,
          gmail,
          role,
          passwordHash: hashedPassword,
          profileData: profileData || {},
          createdAt: new Date().toISOString()
        })

        return handleCORS(NextResponse.json({ 
          success: true, 
          user: { id: newUser.id, USN: newUser.USN, gmail: newUser.gmail, role: newUser.role }
        }))

      case 'auth/login':
        const { clusterID: loginClusterID, USN: loginUSN, password: loginPassword } = body
        
        if (!loginClusterID || !loginUSN || !loginPassword) {
          return handleCORS(NextResponse.json({ error: 'All fields required' }, { status: 400 }))
        }

        // Check rate limiting
        const { locked } = await checkLoginAttempts(`${loginClusterID}:${loginUSN}`)
        if (locked) {
          return handleCORS(NextResponse.json({ error: 'Too many failed attempts. Try again later.' }, { status: 429 }))
        }

        // Find user
        const user = await getUserByClusterUSN(loginClusterID, loginUSN)
        if (!user) {
          await redisIncrementLoginAttempts(`${loginClusterID}:${loginUSN}`)
          return handleCORS(NextResponse.json({ error: 'Invalid credentials' }, { status: 401 }))
        }

        // Verify password
        const validPassword = await bcrypt.compare(loginPassword, user.passwordHash)
        if (!validPassword) {
          await redisIncrementLoginAttempts(`${loginClusterID}:${loginUSN}`)
          return handleCORS(NextResponse.json({ error: 'Invalid credentials' }, { status: 401 }))
        }

        // Reset login attempts on successful login
        await resetLoginAttempts(`${loginClusterID}:${loginUSN}`)

        // Send login alert
        const loginDetails = {
          timestamp: new Date().toISOString(),
          device: request.headers.get('user-agent') || 'Unknown device'
        }
        await sendLoginAlert(user.gmail, user.profileData?.name || user.USN, loginDetails)

        return handleCORS(NextResponse.json({ 
          success: true, 
          user: { 
            id: user.id, 
            clusterID: user.clusterID,
            USN: user.USN, 
            gmail: user.gmail, 
            role: user.role,
            profileData: user.profileData 
          }
        }))

      case 'startup-ideas':
        const { owner_id, clusterID: ideaClusterID, title, description, tags } = body
        
        if (!owner_id || !ideaClusterID || !title || !description) {
          return handleCORS(NextResponse.json({ error: 'Required fields missing' }, { status: 400 }))
        }

        const newIdea = await createStartupIdea({
          id: uuidv4(),
          owner_id,
          clusterID: ideaClusterID,
          title,
          description,
          tags: tags || [],
          createdAt: new Date().toISOString()
        })

        return handleCORS(NextResponse.json({ success: true, data: newIdea }))

      case 'startup-ideas/interest':
        const { idea_id, interested_user_id } = body
        
        if (!idea_id || !interested_user_id) {
          return handleCORS(NextResponse.json({ error: 'Required fields missing' }, { status: 400 }))
        }

        // Check if interest already exists
        const { data: existingInterest } = await supabase
          .from('idea_interest')
          .select('*')
          .eq('idea_id', idea_id)
          .eq('interested_user_id', interested_user_id)
          .single()

        if (existingInterest) {
          return handleCORS(NextResponse.json({ error: 'Interest already recorded' }, { status: 409 }))
        }

        // Create interest record
        const newInterest = await createInterest({
          id: uuidv4(),
          idea_id,
          interested_user_id,
          status: 'interested',
          createdAt: new Date().toISOString()
        })

        // Get startup and user details for email notification
        const [startupResult, userResult] = await Promise.all([
          supabase
            .from('startup_ideas')
            .select('*, users!startup_ideas_owner_id_fkey(*)')
            .eq('id', idea_id)
            .single(),
          supabase
            .from('users')
            .select('*')
            .eq('id', interested_user_id)
            .single()
        ])

        if (startupResult.data && userResult.data) {
          const startup = startupResult.data
          const interestedUser = userResult.data
          
          // Send email notification to startup owner
          await sendInterestNotification(
            startup.users.gmail,
            interestedUser.profileData?.name || interestedUser.USN,
            startup.title,
            startup.id
          )
        }

        return handleCORS(NextResponse.json({ success: true, data: newInterest }))

      case 'job-posts':
        const { alumni_id, clusterID: jobClusterID, title: jobTitle, description: jobDescription, skills, requirements, company, location } = body
        
        if (!alumni_id || !jobClusterID || !jobTitle || !jobDescription) {
          return handleCORS(NextResponse.json({ error: 'Required fields missing' }, { status: 400 }))
        }

        const newJob = await createJobPost({
          id: uuidv4(),
          alumni_id,
          clusterID: jobClusterID,
          title: jobTitle,
          description: jobDescription,
          skills: skills || [],
          requirements: requirements || '',
          company: company || '',
          location: location || '',
          createdAt: new Date().toISOString()
        })

        return handleCORS(NextResponse.json({ success: true, data: newJob }))

      case 'otp/generate':
        const { identifier } = body
        if (!identifier) {
          return handleCORS(NextResponse.json({ error: 'Identifier required' }, { status: 400 }))
        }

        const otp = await createOTP(identifier)
        
        // In development, return OTP for testing
        if (process.env.NODE_ENV === 'development') {
          return handleCORS(NextResponse.json({ success: true, otp }))
        }
        
        return handleCORS(NextResponse.json({ success: true, message: 'OTP sent' }))

      case 'otp/verify':
        const { identifier: verifyIdentifier, otp: verifyOtp } = body
        if (!verifyIdentifier || !verifyOtp) {
          return handleCORS(NextResponse.json({ error: 'Identifier and OTP required' }, { status: 400 }))
        }

        const isValid = await verifyOTP(verifyIdentifier, verifyOtp)
        if (!isValid) {
          return handleCORS(NextResponse.json({ error: 'Invalid or expired OTP' }, { status: 400 }))
        }

        return handleCORS(NextResponse.json({ success: true, message: 'OTP verified' }))

      default:
        return handleCORS(NextResponse.json({ error: 'Endpoint not found' }, { status: 404 }))
    }
  } catch (error) {
    console.error('POST Error:', error)
    return handleCORS(NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 }))
  }
}