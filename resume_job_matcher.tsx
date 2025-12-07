import React, { useState } from 'react';
import { Upload, Briefcase, FileText, TrendingUp, CheckCircle, AlertCircle, Star, ArrowLeft, ArrowRight, Home } from 'lucide-react';

export default function ResumeJobMatcher() {
  const [currentPage, setCurrentPage] = useState('home');
  const [resume, setResume] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);

  const jobCategories = {
    'data-scientist': {
      title: 'Data Scientist',
      resume: `Sarah Johnson
Data Scientist
Email: sarah.j@email.com | Phone: (555) 987-6543

PROFESSIONAL SUMMARY
Data Scientist with 4+ years of experience in machine learning, statistical analysis, and data visualization.

EXPERIENCE
Senior Data Scientist | DataTech Solutions | Jan 2022 - Present
- Developed machine learning models using Python (scikit-learn, TensorFlow) improving prediction accuracy by 35%
- Built automated data pipelines processing 10M+ records daily using Apache Spark
- Created interactive dashboards using Tableau and Power BI
- Implemented A/B testing framework

SKILLS
Programming: Python, R, SQL
ML/AI: scikit-learn, TensorFlow, Keras, PyTorch
Big Data: Apache Spark, Hadoop
Visualization: Tableau, Power BI
Databases: PostgreSQL, MySQL, MongoDB

EDUCATION
Master of Science in Data Science | Tech University | 2017-2019

CERTIFICATIONS
- AWS Certified Machine Learning Specialty`,
      job: `Senior Data Scientist - InnovateTech AI

REQUIREMENTS
- 5+ years of experience in data science or machine learning
- Strong proficiency in Python and data science libraries
- Experience with deep learning frameworks (TensorFlow or PyTorch)
- Experience with cloud platforms (AWS, Azure, or GCP)
- Strong SQL skills and big data technologies
- Excellent communication skills

RESPONSIBILITIES
- Design and implement machine learning models
- Deploy models to production
- Conduct A/B testing and statistical analysis
- Create data visualizations
- Mentor junior data scientists`
    },
    'software-engineer': {
      title: 'Software Engineer',
      resume: `Michael Chen
Full Stack Software Engineer
Email: m.chen@email.com | Phone: (555) 234-5678

SUMMARY
Full Stack Software Engineer with 5+ years building scalable web applications. Expert in React, Node.js, and cloud technologies.

EXPERIENCE
Senior Software Engineer | TechCorp Inc | Mar 2021 - Present
- Led microservices architecture serving 2M+ users using Node.js
- Built responsive web apps using React, TypeScript, and Redux
- Implemented CI/CD pipelines with Jenkins and Docker
- Designed RESTful APIs and GraphQL endpoints
- Mentored 4 junior developers

TECHNICAL SKILLS
Languages: JavaScript, TypeScript, Python, Java
Frontend: React, Vue.js, HTML5, CSS3, Tailwind
Backend: Node.js, Express, Django
Databases: PostgreSQL, MongoDB, Redis
DevOps: Docker, Kubernetes, AWS, Jenkins

EDUCATION
BS in Computer Science | Tech University | 2013-2017

CERTIFICATIONS
- AWS Certified Developer Associate`,
      job: `Senior Full Stack Engineer - CloudTech Solutions

REQUIRED QUALIFICATIONS
- 5+ years of professional software development
- Strong proficiency in JavaScript/TypeScript and React
- Experience with Node.js backend development
- Understanding of RESTful APIs and microservices
- Experience with cloud platforms (AWS, Azure, GCP)
- Git version control proficiency

RESPONSIBILITIES
- Design and develop full-stack web applications
- Write clean, maintainable code
- Collaborate with cross-functional teams
- Optimize application performance`
    },
    'product-manager': {
      title: 'Product Manager',
      resume: `Emily Rodriguez
Senior Product Manager
Email: emily.r@email.com | Phone: (555) 345-6789

SUMMARY
Product Manager with 6+ years leading cross-functional teams to deliver innovative products.

EXPERIENCE
Senior Product Manager | TechVentures Inc | Apr 2021 - Present
- Led product roadmap for SaaS platform generating $10M ARR
- Conducted user research and A/B testing increasing engagement by 45%
- Managed cross-functional teams of 20+ people
- Defined KPIs and tracked product performance

SKILLS
Product: Roadmapping, User Research, A/B Testing
Tools: Jira, Asana, Figma, Amplitude, Google Analytics
Methodologies: Agile, Scrum, Design Thinking

EDUCATION
MBA | Business School | 2016-2018

CERTIFICATIONS
- Certified Scrum Product Owner (CSPO)`,
      job: `Senior Product Manager - GrowthTech Solutions

REQUIREMENTS
- 5+ years of product management experience in B2B SaaS
- Track record of launching and scaling products
- Strong analytical and data-driven decision making
- Experience with user research
- Cross-functional collaboration skills
- Agile/Scrum experience

RESPONSIBILITIES
- Define and execute product strategy
- Develop product roadmap
- Gather and prioritize requirements
- Analyze product performance
- Present updates to leadership`
    },
    'digital-marketing': {
      title: 'Digital Marketing Manager',
      resume: `Jessica Taylor
Digital Marketing Manager
Email: j.taylor@email.com | Phone: (555) 456-7890

SUMMARY
Digital Marketing Manager with 5+ years driving online growth through SEO, PPC, and content marketing.

EXPERIENCE
Digital Marketing Manager | MarketPro Agency | Jan 2021 - Present
- Managed $500K annual digital marketing budget
- Increased organic traffic by 150% through SEO
- Led PPC campaigns generating 300+ qualified leads monthly
- Grew social media to 100K+ followers with 8% engagement
- Implemented HubSpot marketing automation

SKILLS
Channels: SEO, SEM, PPC, Social Media, Email Marketing
Tools: Google Analytics, Google Ads, Facebook Ads, HubSpot
Analytics: Google Tag Manager, A/B Testing

EDUCATION
BA in Marketing | University of Business | 2013-2017

CERTIFICATIONS
- Google Analytics Certified
- Google Ads Certification`,
      job: `Senior Digital Marketing Manager - GrowthVentures Inc

REQUIRED QUALIFICATIONS
- 5+ years of digital marketing experience
- Proven track record of driving growth
- Strong SEO, SEM, and paid advertising experience
- Marketing analytics expertise
- Budget management experience ($300K+)
- Google Analytics and automation platform proficiency

RESPONSIBILITIES
- Develop digital marketing strategy
- Manage multi-channel campaigns
- Analyze and optimize for ROI
- Collaborate with sales team
- Lead marketing team`
    },
    'devops-engineer': {
      title: 'DevOps Engineer',
      resume: `David Kumar
DevOps Engineer
Email: d.kumar@email.com | Phone: (555) 567-8901

SUMMARY
DevOps Engineer with 4+ years automating infrastructure and implementing CI/CD pipelines.

EXPERIENCE
Senior DevOps Engineer | CloudSystems Inc | Feb 2022 - Present
- Implemented CI/CD pipelines using Jenkins reducing deployment time by 80%
- Managed AWS infrastructure serving 5M+ users with Terraform
- Orchestrated containerized apps using Kubernetes and Docker
- Implemented monitoring with Prometheus and Grafana
- Reduced infrastructure costs by 40%

TECHNICAL SKILLS
Cloud: AWS (EC2, S3, RDS, Lambda, EKS), Azure, GCP
Containers: Docker, Kubernetes
CI/CD: Jenkins, GitLab CI, GitHub Actions
IaC: Terraform, CloudFormation, Ansible
Monitoring: Prometheus, Grafana, ELK Stack
Scripting: Python, Bash

EDUCATION
BS in Computer Engineering | Tech Institute | 2015-2019

CERTIFICATIONS
- AWS Certified Solutions Architect - Professional
- Certified Kubernetes Administrator (CKA)`,
      job: `Senior DevOps Engineer - ScaleOps Technologies

REQUIRED SKILLS
- 5+ years in DevOps or SRE role
- Strong AWS or cloud platform experience
- Docker and Kubernetes expertise
- Infrastructure as Code (Terraform, CloudFormation)
- CI/CD pipeline experience
- Linux/Unix administration
- Python or Bash scripting

RESPONSIBILITIES
- Design and maintain cloud infrastructure
- Build and optimize CI/CD pipelines
- Manage Kubernetes clusters
- Implement monitoring and logging
- Automate infrastructure provisioning
- Ensure security best practices`
    },
    'ux-designer': {
      title: 'UX/UI Designer',
      resume: `Alexandra Martinez
Senior UX/UI Designer
Email: alex.m@email.com | Phone: (555) 678-9012

SUMMARY
Creative UX/UI Designer with 5+ years designing intuitive digital experiences.

EXPERIENCE
Senior UX/UI Designer | DesignHub Studios | Mar 2021 - Present
- Led design process for apps serving 1M+ users
- Conducted user research including interviews and usability testing
- Created wireframes, prototypes, and mockups using Figma
- Designed and maintained design system
- Improved user satisfaction by 45%

SKILLS
Design Tools: Figma, Adobe XD, Sketch
Prototyping: InVision, Principle
Research: User interviews, Usability testing, A/B testing
Other: Design systems, Responsive design, Accessibility

EDUCATION
BFA in Graphic Design | Art Institute | 2014-2018

CERTIFICATIONS
- Google UX Design Professional Certificate`,
      job: `Senior UX/UI Designer - InnovateApp Solutions

REQUIRED QUALIFICATIONS
- 5+ years of UX/UI design experience
- Strong portfolio demonstrating user-centered design
- Expertise in Figma, Sketch, or Adobe XD
- User research and usability testing experience
- Wireframing and prototyping skills
- Responsive design knowledge
- Accessibility standards (WCAG)

RESPONSIBILITIES
- Lead UX/UI design for new features
- Conduct user research
- Create wireframes and prototypes
- Design high-fidelity mockups
- Build and maintain design system
- Collaborate with product and engineering`
    }
  };

  const loadSampleData = (category) => {
    if (jobCategories[category]) {
      setResume(jobCategories[category].resume);
      setJobDescription(jobCategories[category].job);
      setShowCategoryModal(false);
    }
  };

  const analyzeMatch = async () => {
    if (!resume.trim() || !jobDescription.trim()) {
      alert('Please provide both resume and job description');
      return;
    }

    setLoading(true);
    
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [{
            role: 'user',
            content: `Analyze this resume against the job description and provide a detailed matching analysis in JSON format only (no markdown, no preamble).

Resume:
${resume}

Job Description:
${jobDescription}

Return ONLY a JSON object with this exact structure:
{
  "matchScore": <number 0-100>,
  "matchingSkills": [<array of matching skills>],
  "missingSkills": [<array of missing skills>],
  "strengths": [<array of 3-4 strength points>],
  "improvements": [<array of 3-4 specific improvement suggestions>],
  "summary": "<brief 2-3 sentence overall assessment>"
}`
          }]
        })
      });

      const data = await response.json();
      const content = data.content[0].text;
      
      const cleanContent = content.replace(/```json|```/g, '').trim();
      const result = JSON.parse(cleanContent);
      
      setAnalysis(result);
      setCurrentPage('results');
    } catch (error) {
      console.error('Analysis error:', error);
      alert('Error analyzing resume. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // HOME PAGE
  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Briefcase className="w-16 h-16 text-indigo-600 mr-4" />
            <h1 className="text-5xl font-bold text-gray-800">AI Resume Matcher</h1>
          </div>
          <p className="text-xl text-gray-600 mb-8">
            Analyze resume compatibility with job descriptions using advanced AI
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="flex items-center justify-center mb-4">
              <FileText className="w-12 h-12 text-indigo-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">Upload Resume</h2>
            <p className="text-gray-600 text-center mb-6">
              Start by uploading or pasting the candidate's resume
            </p>
            <button
              onClick={() => setCurrentPage('resume')}
              className="w-full px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold"
            >
              Get Started
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
            <div className="flex items-center justify-center mb-4">
              <Briefcase className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">How It Works</h2>
            <ul className="text-gray-600 space-y-2">
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">1.</span>
                <span>Upload resume and job description</span>
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">2.</span>
                <span>AI analyzes compatibility</span>
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">3.</span>
                <span>Get detailed matching report</span>
              </li>
              <li className="flex items-start">
                <span className="text-indigo-600 mr-2">4.</span>
                <span>Receive improvement suggestions</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  // RESUME PAGE
  const ResumePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setCurrentPage('home')}
          className="mb-6 flex items-center text-indigo-600 hover:text-indigo-700 font-semibold"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </button>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center mb-6">
            <FileText className="w-8 h-8 text-indigo-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-800">Upload Resume</h1>
          </div>

          <p className="text-gray-600 mb-6">
            Paste the candidate's resume content below or use the sample data to try it out.
          </p>

          <button
            onClick={() => setShowCategoryModal(true)}
            className="mb-4 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition text-sm font-semibold"
          >
            📂 Load Sample Resume & Job
          </button>

          <textarea
            value={resume}
            onChange={(e) => setResume(e.target.value)}
            placeholder="Paste resume content here..."
            className="w-full h-96 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none mb-6"
          />

          <div className="flex justify-end">
            <button
              onClick={() => {
                if (!resume.trim()) {
                  alert('Please enter resume content');
                  return;
                }
                setCurrentPage('job');
              }}
              className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-semibold flex items-center"
            >
              Next: Job Description
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // JOB DESCRIPTION PAGE
  const JobPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setCurrentPage('resume')}
          className="mb-6 flex items-center text-indigo-600 hover:text-indigo-700 font-semibold"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Resume
        </button>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <div className="flex items-center mb-6">
            <Briefcase className="w-8 h-8 text-indigo-600 mr-3" />
            <h1 className="text-3xl font-bold text-gray-800">Job Description</h1>
          </div>

          <p className="text-gray-600 mb-6">
            Paste the job description below or use the sample data.
          </p>

          <button
            onClick={() => setShowCategoryModal(true)}
            className="mb-4 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition text-sm font-semibold"
          >
            📂 Load Sample Resume & Job
          </button>

          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste job description here..."
            className="w-full h-96 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none mb-6"
          />

          <div className="flex justify-between">
            <button
              onClick={() => setCurrentPage('resume')}
              className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-semibold flex items-center"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Previous
            </button>
            <button
              onClick={analyzeMatch}
              disabled={loading}
              className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed font-semibold"
            >
              {loading ? 'Analyzing...' : 'Analyze Match'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // RESULTS PAGE
  const ResultsPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={() => setCurrentPage('home')}
            className="flex items-center text-indigo-600 hover:text-indigo-700 font-semibold"
          >
            <Home className="w-5 h-5 mr-2" />
            Home
          </button>
          <button
            onClick={() => {
              setResume('');
              setJobDescription('');
              setAnalysis(null);
              setCurrentPage('home');
            }}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            New Analysis
          </button>
        </div>

        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Analysis Results</h1>

        {analysis && (
          <div className="space-y-6">
            {/* Match Score */}
            <div className="bg-white rounded-xl shadow-lg p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Match Score</h2>
              <div className="relative w-40 h-40 mx-auto">
                <svg className="transform -rotate-90 w-40 h-40">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="#e5e7eb"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke={analysis.matchScore >= 70 ? '#10b981' : analysis.matchScore >= 50 ? '#f59e0b' : '#ef4444'}
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 70}`}
                    strokeDashoffset={`${2 * Math.PI * 70 * (1 - analysis.matchScore / 100)}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl font-bold text-gray-800">{analysis.matchScore}%</span>
                </div>
              </div>
              <p className="mt-4 text-gray-600 max-w-2xl mx-auto">{analysis.summary}</p>
            </div>

            {/* Skills Analysis */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Matching Skills */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center mb-4">
                  <CheckCircle className="w-6 h-6 text-green-600 mr-2" />
                  <h3 className="text-xl font-semibold text-gray-800">Matching Skills</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {analysis.matchingSkills.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Missing Skills */}
              <div className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex items-center mb-4">
                  <AlertCircle className="w-6 h-6 text-red-600 mr-2" />
                  <h3 className="text-xl font-semibold text-gray-800">Missing Skills</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {analysis.missingSkills.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Strengths */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <Star className="w-6 h-6 text-yellow-600 mr-2" />
                <h3 className="text-xl font-semibold text-gray-800">Strengths</h3>
              </div>
              <ul className="space-y-3">
                {analysis.strengths.map((strength, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-yellow-600 mr-3 text-xl">✓</span>
                    <span className="text-gray-700">{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Improvements */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <TrendingUp className="w-6 h-6 text-blue-600 mr-2" />
                <h3 className="text-xl font-semibold text-gray-800">Suggested Improvements</h3>
              </div>
              <ul className="space-y-3">
                {analysis.improvements.map((improvement, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-blue-600 mr-3 text-xl">→</span>
                    <span className="text-gray-700">{improvement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // Category Modal Component
  const CategoryModal = () => {
    if (!showCategoryModal) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[80vh] overflow-y-auto p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Select Job Category</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {Object.entries(jobCategories).map(([key, value]) => (
              <button
                key={key}
                onClick={() => loadSampleData(key)}
                className="p-4 border-2 border-gray-200 rounded-lg hover:border-indigo-500 hover:bg-indigo-50 transition text-left"
              >
                <h4 className="font-semibold text-lg text-gray-800">{value.title}</h4>
                <p className="text-sm text-gray-600 mt-1">Load sample resume & job</p>
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowCategoryModal(false)}
            className="mt-6 w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition font-semibold"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  };

  // RENDER CURRENT PAGE
  return (
    <>
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'resume' && <ResumePage />}
      {currentPage === 'job' && <JobPage />}
      {currentPage === 'results' && <ResultsPage />}
      <CategoryModal />
    </>
  );
}