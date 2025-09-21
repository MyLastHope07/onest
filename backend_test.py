#!/usr/bin/env python3
"""
Comprehensive Backend API Testing for Alumni Connect & Referral System
Tests all API endpoints with realistic data scenarios
"""

import requests
import json
import time
import uuid
from datetime import datetime

# Configuration
BASE_URL = "https://status-dashboard-8.preview.emergentagent.com/api"
HEADERS = {"Content-Type": "application/json"}

class AlumniConnectTester:
    def __init__(self):
        self.base_url = BASE_URL
        self.headers = HEADERS
        self.test_results = []
        self.test_data = {}
        
    def log_result(self, test_name, success, message, details=None):
        """Log test results"""
        result = {
            "test": test_name,
            "success": success,
            "message": message,
            "timestamp": datetime.now().isoformat(),
            "details": details or {}
        }
        self.test_results.append(result)
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status}: {test_name} - {message}")
        if details and not success:
            print(f"   Details: {details}")
    
    def test_college_search(self):
        """Test college search functionality"""
        print("\n=== Testing College Search ===")
        
        # Test 1: Search with valid term
        try:
            response = requests.get(f"{self.base_url}/colleges/search?q=R.V.", timeout=10)
            if response.status_code == 200:
                data = response.json()
                if 'data' in data and isinstance(data['data'], list):
                    self.log_result("College Search - Valid Term", True, f"Found {len(data['data'])} colleges")
                    if data['data']:
                        self.test_data['sample_college'] = data['data'][0]
                else:
                    self.log_result("College Search - Valid Term", False, "Invalid response format", {"response": data})
            else:
                self.log_result("College Search - Valid Term", False, f"HTTP {response.status_code}", {"response": response.text})
        except Exception as e:
            self.log_result("College Search - Valid Term", False, f"Request failed: {str(e)}")
        
        # Test 2: Search with empty term
        try:
            response = requests.get(f"{self.base_url}/colleges/search?q=", timeout=10)
            if response.status_code == 200:
                data = response.json()
                self.log_result("College Search - Empty Term", True, "Handled empty search correctly")
            else:
                self.log_result("College Search - Empty Term", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("College Search - Empty Term", False, f"Request failed: {str(e)}")
        
        # Test 3: Get all colleges
        try:
            response = requests.get(f"{self.base_url}/colleges", timeout=10)
            if response.status_code == 200:
                data = response.json()
                if 'data' in data and isinstance(data['data'], list):
                    self.log_result("Get All Colleges", True, f"Retrieved {len(data['data'])} colleges")
                    if data['data'] and not self.test_data.get('sample_college'):
                        self.test_data['sample_college'] = data['data'][0]
                else:
                    self.log_result("Get All Colleges", False, "Invalid response format")
            else:
                self.log_result("Get All Colleges", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("Get All Colleges", False, f"Request failed: {str(e)}")
    
    def test_college_validation(self):
        """Test college validation endpoint"""
        print("\n=== Testing College Validation ===")
        
        # Test 1: Valid college name
        try:
            payload = {"collegeName": "R.V. College of Engineering"}
            response = requests.post(f"{self.base_url}/auth/validate-college", 
                                   json=payload, headers=self.headers, timeout=10)
            if response.status_code == 200:
                data = response.json()
                if data.get('found'):
                    self.log_result("College Validation - Valid Name", True, "College found successfully")
                    if 'college' in data:
                        self.test_data['validated_college'] = data['college']
                else:
                    self.log_result("College Validation - Valid Name", False, "College not found", {"response": data})
            else:
                self.log_result("College Validation - Valid Name", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("College Validation - Valid Name", False, f"Request failed: {str(e)}")
        
        # Test 2: Invalid college name
        try:
            payload = {"collegeName": "NonExistent College"}
            response = requests.post(f"{self.base_url}/auth/validate-college", 
                                   json=payload, headers=self.headers, timeout=10)
            if response.status_code == 200:
                data = response.json()
                if not data.get('found'):
                    self.log_result("College Validation - Invalid Name", True, "Correctly rejected invalid college")
                else:
                    self.log_result("College Validation - Invalid Name", False, "Should not find invalid college")
            else:
                self.log_result("College Validation - Invalid Name", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("College Validation - Invalid Name", False, f"Request failed: {str(e)}")
        
        # Test 3: Missing college name
        try:
            payload = {}
            response = requests.post(f"{self.base_url}/auth/validate-college", 
                                   json=payload, headers=self.headers, timeout=10)
            if response.status_code == 400:
                self.log_result("College Validation - Missing Name", True, "Correctly rejected missing college name")
            else:
                self.log_result("College Validation - Missing Name", False, f"Expected 400, got {response.status_code}")
        except Exception as e:
            self.log_result("College Validation - Missing Name", False, f"Request failed: {str(e)}")
    
    def test_user_registration(self):
        """Test user registration functionality"""
        print("\n=== Testing User Registration ===")
        
        # Use sample college data or default
        college = self.test_data.get('sample_college') or {
            'clusterID': 'RVCE_001',
            'name': 'R.V. College of Engineering',
            'regex': '^1RV[0-9]{2}[A-Z]{2}[0-9]{3}$'
        }
        
        # Test 1: Valid registration
        try:
            user_id = str(uuid.uuid4())
            payload = {
                "clusterID": college['clusterID'],
                "USN": "1RV21CS001",  # Valid USN format for RVCE
                "gmail": f"student{user_id[:8]}@rvce.edu.in",
                "password": "SecurePass123!",
                "role": "student",
                "profileData": {
                    "name": "John Doe",
                    "branch": "Computer Science",
                    "year": "2021"
                }
            }
            response = requests.post(f"{self.base_url}/auth/register", 
                                   json=payload, headers=self.headers, timeout=10)
            if response.status_code == 200:
                data = response.json()
                if data.get('success'):
                    self.log_result("User Registration - Valid Data", True, "User registered successfully")
                    self.test_data['registered_user'] = payload
                    self.test_data['registered_user']['id'] = data.get('user', {}).get('id')
                else:
                    self.log_result("User Registration - Valid Data", False, "Registration failed", {"response": data})
            else:
                self.log_result("User Registration - Valid Data", False, f"HTTP {response.status_code}", {"response": response.text})
        except Exception as e:
            self.log_result("User Registration - Valid Data", False, f"Request failed: {str(e)}")
        
        # Test 2: Invalid USN format
        try:
            payload = {
                "clusterID": college['clusterID'],
                "USN": "INVALID_USN",
                "gmail": "invalid@test.com",
                "password": "password123",
                "role": "student"
            }
            response = requests.post(f"{self.base_url}/auth/register", 
                                   json=payload, headers=self.headers, timeout=10)
            if response.status_code == 400:
                self.log_result("User Registration - Invalid USN", True, "Correctly rejected invalid USN format")
            else:
                self.log_result("User Registration - Invalid USN", False, f"Expected 400, got {response.status_code}")
        except Exception as e:
            self.log_result("User Registration - Invalid USN", False, f"Request failed: {str(e)}")
        
        # Test 3: Missing required fields
        try:
            payload = {"clusterID": college['clusterID']}
            response = requests.post(f"{self.base_url}/auth/register", 
                                   json=payload, headers=self.headers, timeout=10)
            if response.status_code == 400:
                self.log_result("User Registration - Missing Fields", True, "Correctly rejected incomplete data")
            else:
                self.log_result("User Registration - Missing Fields", False, f"Expected 400, got {response.status_code}")
        except Exception as e:
            self.log_result("User Registration - Missing Fields", False, f"Request failed: {str(e)}")
    
    def test_user_login(self):
        """Test user login functionality"""
        print("\n=== Testing User Login ===")
        
        registered_user = self.test_data.get('registered_user')
        if not registered_user:
            self.log_result("User Login - Setup", False, "No registered user available for login test")
            return
        
        # Test 1: Valid login
        try:
            payload = {
                "clusterID": registered_user['clusterID'],
                "USN": registered_user['USN'],
                "password": registered_user['password']
            }
            response = requests.post(f"{self.base_url}/auth/login", 
                                   json=payload, headers=self.headers, timeout=10)
            if response.status_code == 200:
                data = response.json()
                if data.get('success'):
                    self.log_result("User Login - Valid Credentials", True, "Login successful")
                    self.test_data['logged_in_user'] = data.get('user')
                else:
                    self.log_result("User Login - Valid Credentials", False, "Login failed", {"response": data})
            else:
                self.log_result("User Login - Valid Credentials", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("User Login - Valid Credentials", False, f"Request failed: {str(e)}")
        
        # Test 2: Invalid password
        try:
            payload = {
                "clusterID": registered_user['clusterID'],
                "USN": registered_user['USN'],
                "password": "wrongpassword"
            }
            response = requests.post(f"{self.base_url}/auth/login", 
                                   json=payload, headers=self.headers, timeout=10)
            if response.status_code == 401:
                self.log_result("User Login - Invalid Password", True, "Correctly rejected invalid password")
            else:
                self.log_result("User Login - Invalid Password", False, f"Expected 401, got {response.status_code}")
        except Exception as e:
            self.log_result("User Login - Invalid Password", False, f"Request failed: {str(e)}")
        
        # Test 3: Non-existent user
        try:
            payload = {
                "clusterID": registered_user['clusterID'],
                "USN": "1RV21CS999",
                "password": "somepassword"
            }
            response = requests.post(f"{self.base_url}/auth/login", 
                                   json=payload, headers=self.headers, timeout=10)
            if response.status_code == 401:
                self.log_result("User Login - Non-existent User", True, "Correctly rejected non-existent user")
            else:
                self.log_result("User Login - Non-existent User", False, f"Expected 401, got {response.status_code}")
        except Exception as e:
            self.log_result("User Login - Non-existent User", False, f"Request failed: {str(e)}")
    
    def test_startup_ideas(self):
        """Test startup ideas functionality"""
        print("\n=== Testing Startup Ideas ===")
        
        college = self.test_data.get('sample_college') or {'clusterID': 'RVCE_001'}
        user = self.test_data.get('logged_in_user') or self.test_data.get('registered_user')
        
        if not user:
            self.log_result("Startup Ideas - Setup", False, "No user available for startup ideas test")
            return
        
        # Test 1: Create startup idea
        try:
            payload = {
                "owner_id": user.get('id') or str(uuid.uuid4()),
                "clusterID": college['clusterID'],
                "title": "AI-Powered Study Assistant",
                "description": "An intelligent tutoring system that helps students learn more effectively using personalized AI recommendations.",
                "tags": ["AI", "Education", "Machine Learning", "Student Tools"]
            }
            response = requests.post(f"{self.base_url}/startup-ideas", 
                                   json=payload, headers=self.headers, timeout=10)
            if response.status_code == 200:
                data = response.json()
                if data.get('success'):
                    self.log_result("Startup Ideas - Create", True, "Startup idea created successfully")
                    self.test_data['created_idea'] = data.get('data')
                else:
                    self.log_result("Startup Ideas - Create", False, "Failed to create startup idea", {"response": data})
            else:
                self.log_result("Startup Ideas - Create", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("Startup Ideas - Create", False, f"Request failed: {str(e)}")
        
        # Test 2: Get startup ideas for cluster
        try:
            response = requests.get(f"{self.base_url}/startup-ideas?clusterID={college['clusterID']}", timeout=10)
            if response.status_code == 200:
                data = response.json()
                if 'data' in data and isinstance(data['data'], list):
                    self.log_result("Startup Ideas - Get by Cluster", True, f"Retrieved {len(data['data'])} startup ideas")
                else:
                    self.log_result("Startup Ideas - Get by Cluster", False, "Invalid response format")
            else:
                self.log_result("Startup Ideas - Get by Cluster", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("Startup Ideas - Get by Cluster", False, f"Request failed: {str(e)}")
        
        # Test 3: Missing clusterID
        try:
            response = requests.get(f"{self.base_url}/startup-ideas", timeout=10)
            if response.status_code == 400:
                self.log_result("Startup Ideas - Missing ClusterID", True, "Correctly rejected missing clusterID")
            else:
                self.log_result("Startup Ideas - Missing ClusterID", False, f"Expected 400, got {response.status_code}")
        except Exception as e:
            self.log_result("Startup Ideas - Missing ClusterID", False, f"Request failed: {str(e)}")
        
        # Test 4: Express interest in startup idea
        created_idea = self.test_data.get('created_idea')
        if created_idea:
            try:
                payload = {
                    "idea_id": created_idea.get('id'),
                    "interested_user_id": str(uuid.uuid4())  # Different user
                }
                response = requests.post(f"{self.base_url}/startup-ideas/interest", 
                                       json=payload, headers=self.headers, timeout=10)
                if response.status_code == 200:
                    data = response.json()
                    if data.get('success'):
                        self.log_result("Startup Ideas - Express Interest", True, "Interest recorded successfully")
                    else:
                        self.log_result("Startup Ideas - Express Interest", False, "Failed to record interest")
                else:
                    self.log_result("Startup Ideas - Express Interest", False, f"HTTP {response.status_code}")
            except Exception as e:
                self.log_result("Startup Ideas - Express Interest", False, f"Request failed: {str(e)}")
    
    def test_job_posts(self):
        """Test job posts functionality"""
        print("\n=== Testing Job Posts ===")
        
        college = self.test_data.get('sample_college') or {'clusterID': 'RVCE_001'}
        user = self.test_data.get('logged_in_user') or self.test_data.get('registered_user')
        
        if not user:
            self.log_result("Job Posts - Setup", False, "No user available for job posts test")
            return
        
        # Test 1: Create job post
        try:
            payload = {
                "alumni_id": user.get('id') or str(uuid.uuid4()),
                "clusterID": college['clusterID'],
                "title": "Software Engineer - Full Stack",
                "description": "We are looking for a talented full-stack developer to join our growing team. Experience with React, Node.js, and databases required.",
                "skills": ["React", "Node.js", "JavaScript", "MongoDB", "REST APIs"],
                "requirements": "2+ years experience in web development",
                "company": "TechCorp Solutions",
                "location": "Bangalore, India"
            }
            response = requests.post(f"{self.base_url}/job-posts", 
                                   json=payload, headers=self.headers, timeout=10)
            if response.status_code == 200:
                data = response.json()
                if data.get('success'):
                    self.log_result("Job Posts - Create", True, "Job post created successfully")
                    self.test_data['created_job'] = data.get('data')
                else:
                    self.log_result("Job Posts - Create", False, "Failed to create job post", {"response": data})
            else:
                self.log_result("Job Posts - Create", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("Job Posts - Create", False, f"Request failed: {str(e)}")
        
        # Test 2: Get job posts for cluster
        try:
            response = requests.get(f"{self.base_url}/job-posts?clusterID={college['clusterID']}", timeout=10)
            if response.status_code == 200:
                data = response.json()
                if 'data' in data and isinstance(data['data'], list):
                    self.log_result("Job Posts - Get by Cluster", True, f"Retrieved {len(data['data'])} job posts")
                else:
                    self.log_result("Job Posts - Get by Cluster", False, "Invalid response format")
            else:
                self.log_result("Job Posts - Get by Cluster", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("Job Posts - Get by Cluster", False, f"Request failed: {str(e)}")
        
        # Test 3: Missing clusterID
        try:
            response = requests.get(f"{self.base_url}/job-posts", timeout=10)
            if response.status_code == 400:
                self.log_result("Job Posts - Missing ClusterID", True, "Correctly rejected missing clusterID")
            else:
                self.log_result("Job Posts - Missing ClusterID", False, f"Expected 400, got {response.status_code}")
        except Exception as e:
            self.log_result("Job Posts - Missing ClusterID", False, f"Request failed: {str(e)}")
    
    def test_analytics_dashboard(self):
        """Test analytics dashboard functionality"""
        print("\n=== Testing Analytics Dashboard ===")
        
        college = self.test_data.get('sample_college') or {'clusterID': 'RVCE_001'}
        
        # Test 1: Get dashboard analytics
        try:
            response = requests.get(f"{self.base_url}/analytics/dashboard?clusterID={college['clusterID']}", timeout=10)
            if response.status_code == 200:
                data = response.json()
                if 'data' in data:
                    analytics = data['data']
                    expected_fields = ['totalUsers', 'totalJobs', 'totalIdeas', 'totalInterests']
                    if all(field in analytics for field in expected_fields):
                        self.log_result("Analytics Dashboard - Get Stats", True, 
                                      f"Retrieved analytics: {analytics['totalUsers']} users, {analytics['totalJobs']} jobs, {analytics['totalIdeas']} ideas")
                    else:
                        self.log_result("Analytics Dashboard - Get Stats", False, "Missing expected analytics fields")
                else:
                    self.log_result("Analytics Dashboard - Get Stats", False, "Invalid response format")
            else:
                self.log_result("Analytics Dashboard - Get Stats", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("Analytics Dashboard - Get Stats", False, f"Request failed: {str(e)}")
        
        # Test 2: Missing clusterID
        try:
            response = requests.get(f"{self.base_url}/analytics/dashboard", timeout=10)
            if response.status_code == 400:
                self.log_result("Analytics Dashboard - Missing ClusterID", True, "Correctly rejected missing clusterID")
            else:
                self.log_result("Analytics Dashboard - Missing ClusterID", False, f"Expected 400, got {response.status_code}")
        except Exception as e:
            self.log_result("Analytics Dashboard - Missing ClusterID", False, f"Request failed: {str(e)}")
    
    def test_otp_functionality(self):
        """Test OTP generation and verification"""
        print("\n=== Testing OTP Functionality ===")
        
        # Test 1: Generate OTP
        try:
            payload = {"identifier": "test@example.com"}
            response = requests.post(f"{self.base_url}/otp/generate", 
                                   json=payload, headers=self.headers, timeout=10)
            if response.status_code == 200:
                data = response.json()
                if data.get('success'):
                    self.log_result("OTP - Generate", True, "OTP generated successfully")
                    # In development mode, OTP might be returned
                    if 'otp' in data:
                        self.test_data['generated_otp'] = data['otp']
                else:
                    self.log_result("OTP - Generate", False, "Failed to generate OTP")
            else:
                self.log_result("OTP - Generate", False, f"HTTP {response.status_code}")
        except Exception as e:
            self.log_result("OTP - Generate", False, f"Request failed: {str(e)}")
        
        # Test 2: Verify OTP (if we have one)
        generated_otp = self.test_data.get('generated_otp')
        if generated_otp:
            try:
                payload = {
                    "identifier": "test@example.com",
                    "otp": generated_otp
                }
                response = requests.post(f"{self.base_url}/otp/verify", 
                                       json=payload, headers=self.headers, timeout=10)
                if response.status_code == 200:
                    data = response.json()
                    if data.get('success'):
                        self.log_result("OTP - Verify Valid", True, "OTP verified successfully")
                    else:
                        self.log_result("OTP - Verify Valid", False, "Failed to verify valid OTP")
                else:
                    self.log_result("OTP - Verify Valid", False, f"HTTP {response.status_code}")
            except Exception as e:
                self.log_result("OTP - Verify Valid", False, f"Request failed: {str(e)}")
        
        # Test 3: Verify invalid OTP
        try:
            payload = {
                "identifier": "test@example.com",
                "otp": "123456"  # Invalid OTP
            }
            response = requests.post(f"{self.base_url}/otp/verify", 
                                   json=payload, headers=self.headers, timeout=10)
            if response.status_code == 400:
                self.log_result("OTP - Verify Invalid", True, "Correctly rejected invalid OTP")
            else:
                self.log_result("OTP - Verify Invalid", False, f"Expected 400, got {response.status_code}")
        except Exception as e:
            self.log_result("OTP - Verify Invalid", False, f"Request failed: {str(e)}")
    
    def test_error_handling(self):
        """Test error handling for invalid endpoints"""
        print("\n=== Testing Error Handling ===")
        
        # Test 1: Invalid GET endpoint
        try:
            response = requests.get(f"{self.base_url}/invalid-endpoint", timeout=10)
            if response.status_code == 404:
                self.log_result("Error Handling - Invalid GET Endpoint", True, "Correctly returned 404 for invalid endpoint")
            else:
                self.log_result("Error Handling - Invalid GET Endpoint", False, f"Expected 404, got {response.status_code}")
        except Exception as e:
            self.log_result("Error Handling - Invalid GET Endpoint", False, f"Request failed: {str(e)}")
        
        # Test 2: Invalid POST endpoint
        try:
            response = requests.post(f"{self.base_url}/invalid-endpoint", 
                                   json={}, headers=self.headers, timeout=10)
            if response.status_code == 404:
                self.log_result("Error Handling - Invalid POST Endpoint", True, "Correctly returned 404 for invalid endpoint")
            else:
                self.log_result("Error Handling - Invalid POST Endpoint", False, f"Expected 404, got {response.status_code}")
        except Exception as e:
            self.log_result("Error Handling - Invalid POST Endpoint", False, f"Request failed: {str(e)}")
    
    def run_all_tests(self):
        """Run all test suites"""
        print(f"🚀 Starting Alumni Connect Backend API Tests")
        print(f"📍 Base URL: {self.base_url}")
        print(f"⏰ Started at: {datetime.now().isoformat()}")
        
        # Run all test suites
        self.test_college_search()
        self.test_college_validation()
        self.test_user_registration()
        self.test_user_login()
        self.test_startup_ideas()
        self.test_job_posts()
        self.test_analytics_dashboard()
        self.test_otp_functionality()
        self.test_error_handling()
        
        # Generate summary
        self.generate_summary()
    
    def generate_summary(self):
        """Generate test summary"""
        print("\n" + "="*60)
        print("📊 TEST SUMMARY")
        print("="*60)
        
        total_tests = len(self.test_results)
        passed_tests = sum(1 for result in self.test_results if result['success'])
        failed_tests = total_tests - passed_tests
        
        print(f"Total Tests: {total_tests}")
        print(f"✅ Passed: {passed_tests}")
        print(f"❌ Failed: {failed_tests}")
        print(f"📈 Success Rate: {(passed_tests/total_tests)*100:.1f}%")
        
        if failed_tests > 0:
            print(f"\n🔍 FAILED TESTS:")
            for result in self.test_results:
                if not result['success']:
                    print(f"   ❌ {result['test']}: {result['message']}")
        
        print(f"\n⏰ Completed at: {datetime.now().isoformat()}")
        
        # Save detailed results to file
        with open('/app/backend_test_results.json', 'w') as f:
            json.dump({
                'summary': {
                    'total_tests': total_tests,
                    'passed_tests': passed_tests,
                    'failed_tests': failed_tests,
                    'success_rate': (passed_tests/total_tests)*100
                },
                'test_results': self.test_results,
                'test_data': self.test_data
            }, f, indent=2)
        
        print(f"📄 Detailed results saved to: /app/backend_test_results.json")

if __name__ == "__main__":
    tester = AlumniConnectTester()
    tester.run_all_tests()