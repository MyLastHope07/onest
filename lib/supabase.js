import { createClient } from '@supabase/supabase-js'

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database schema initialization for Alumni Connect
export const initializeDatabase = async () => {
  try {
    // Check if colleges table exists by trying to select from it
    const { data: existingData } = await supabase
      .from('colleges')
      .select('clusterID')
      .limit(1)
    
    if (!existingData || existingData.length === 0) {
      await initializeDefaultData()
    }
    
    console.log('Database initialized successfully')
  } catch (error) {
    console.log('Database initialization in progress - tables may not exist yet')
  }
}

// Initialize default colleges data
export const initializeDefaultData = async () => {
  const defaultColleges = [
    {
      clusterID: 'RVCE_001',
      name: 'R.V. College of Engineering',
      regex: '^1RV[0-9]{2}[A-Z]{2}[0-9]{3}$',
      createdBy: 'system',
      createdAt: new Date().toISOString()
    },
    {
      clusterID: 'BMSCE_001', 
      name: 'B.M.S. College of Engineering',
      regex: '^1BM[0-9]{2}[A-Z]{2}[0-9]{3}$',
      createdBy: 'system',
      createdAt: new Date().toISOString()
    },
    {
      clusterID: 'MSRIT_001',
      name: 'M.S. Ramaiah Institute of Technology',  
      regex: '^1MS[0-9]{2}[A-Z]{2}[0-9]{3}$',
      createdBy: 'system',
      createdAt: new Date().toISOString()
    },
    {
      clusterID: 'PESIT_001',
      name: 'PES Institute of Technology',
      regex: '^1PE[0-9]{2}[A-Z]{2}[0-9]{3}$', 
      createdBy: 'system',
      createdAt: new Date().toISOString()
    }
  ]

  try {
    const { error } = await supabase
      .from('colleges')
      .insert(defaultColleges)

    if (error && !error.message.includes('duplicate key')) {
      console.error('Error initializing default data:', error)
      throw error
    }
  } catch (error) {
    console.log('Default data initialization skipped - may already exist')
  }
}

// College functions
export const searchColleges = async (searchTerm) => {
  const { data, error } = await supabase
    .from('colleges')
    .select('*')
    .ilike('name', `%${searchTerm}%`)
    .order('name')

  if (error) throw error
  return data || []
}

export const getCollegeByClusterID = async (clusterID) => {
  const { data, error } = await supabase
    .from('colleges')
    .select('*')
    .eq('clusterID', clusterID)
    .single()

  if (error && error.code !== 'PGRST116') throw error
  return data
}

// User functions
export const createUser = async (userData) => {
  const { data, error } = await supabase
    .from('users')
    .insert([userData])
    .select()
    .single()

  if (error) throw error
  return data
}

export const getUserByClusterUSN = async (clusterID, usn) => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('clusterID', clusterID)
    .eq('USN', usn)
    .single()

  if (error && error.code !== 'PGRST116') throw error
  return data
}

// Startup Ideas functions
export const getStartupIdeas = async (clusterID, excludeUserId = null) => {
  let query = supabase
    .from('startup_ideas')
    .select(`
      *,
      users!startup_ideas_owner_id_fkey (
        id,
        USN,
        gmail,
        profileData
      )
    `)
    .eq('clusterID', clusterID)
    .order('createdAt', { ascending: false })

  if (excludeUserId) {
    query = query.neq('owner_id', excludeUserId)
  }

  const { data, error } = await query

  if (error) throw error
  return data || []
}

export const createStartupIdea = async (ideaData) => {
  const { data, error } = await supabase
    .from('startup_ideas')
    .insert([ideaData])
    .select()
    .single()

  if (error) throw error
  return data
}

// Interest tracking functions
export const createInterest = async (interestData) => {
  const { data, error } = await supabase
    .from('idea_interest')
    .insert([interestData])
    .select()
    .single()

  if (error) throw error
  return data
}

// Job posts functions
export const getJobPosts = async (clusterID) => {
  const { data, error } = await supabase
    .from('job_posts')
    .select(`
      *,
      users!job_posts_alumni_id_fkey (
        id,
        USN,
        gmail,
        profileData
      )
    `)
    .eq('clusterID', clusterID)
    .order('createdAt', { ascending: false })

  if (error) throw error
  return data || []
}

export const createJobPost = async (jobData) => {
  const { data, error } = await supabase
    .from('job_posts')
    .insert([jobData])
    .select()
    .single()

  if (error) throw error
  return data
}

// Login attempts tracking
export const incrementLoginAttempts = async (clusterSearched) => {
  const { data: existing } = await supabase
    .from('login_attempts')
    .select('*')
    .eq('clusterSearched', clusterSearched)
    .single()

  if (existing) {
    const { data, error } = await supabase
      .from('login_attempts')
      .update({ 
        count: existing.count + 1,
        lastAttempt: new Date().toISOString()
      })
      .eq('id', existing.id)
      .select()
      .single()

    if (error) throw error
    return data
  } else {
    const { data, error } = await supabase
      .from('login_attempts')
      .insert([{
        id: `attempt_${Date.now()}`,
        clusterSearched,
        count: 1,
        lastAttempt: new Date().toISOString()
      }])
      .select()
      .single()

    if (error) throw error
    return data
  }
}