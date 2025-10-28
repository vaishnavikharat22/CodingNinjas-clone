import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CourseCard from './components/CourseCard';
import FilterSidebar from './components/FilterSidebar';
import SearchBar from './components/SearchBar';
import CourseComparison from './components/CourseComparison';
import LearningPathCard from './components/LearningPathCard';
import CoursePreviewModal from './components/CoursePreviewModal';

const CourseCatalog = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeView, setActiveView] = useState('courses');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [filters, setFilters] = useState({
    difficulty: [],
    category: [],
    duration: [],
    technologies: [],
    features: [],
    priceRange: {}
  });
  const [comparisonCourses, setComparisonCourses] = useState([]);
  const [previewCourse, setPreviewCourse] = useState(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Mock data for courses
  const mockCourses = [
  {
    id: 1,
    title: "Complete React Developer Course with Redux, Hooks, and GraphQL",
    description: "Master React from basics to advanced concepts including Redux, Context API, Hooks, and GraphQL. Build real-world projects and deploy to production.",
    image: "https://images.unsplash.com/photo-1670057046254-3b5095eb4b66",
    imageAlt: "Modern laptop displaying React code on screen with colorful syntax highlighting",
    category: "Web Development",
    difficulty: "Intermediate",
    rating: 4.8,
    reviews: 12547,
    price: 89.99,
    originalPrice: 199.99,
    duration: 42.5,
    lessons: 156,
    students: 45230,
    technologies: ["React", "Redux", "JavaScript", "GraphQL", "Node.js"],
    instructor: {
      name: "Sarah Chen",
      title: "Senior Frontend Developer at Google",
      avatar: "https://images.unsplash.com/photo-1668049221564-862149a48e10",
      avatarAlt: "Professional headshot of Asian woman with shoulder-length black hair in business attire",
      rating: 4.9,
      students: 125000,
      courses: 8,
      bio: "Sarah is a Senior Frontend Developer at Google with over 8 years of experience in React development. She has contributed to major open-source projects and has taught over 125,000 students worldwide."
    },
    isNew: false,
    isBestseller: true,
    certificate: true,
    lifetime: true,
    projects: 8,
    learningOutcomes: [
    "Build modern React applications with functional components and hooks",
    "Implement state management with Redux and Context API",
    "Create responsive user interfaces with modern CSS techniques",
    "Integrate GraphQL APIs for efficient data fetching",
    "Deploy applications to production environments"],

    prerequisites: [
    "Basic knowledge of HTML, CSS, and JavaScript",
    "Understanding of ES6+ features",
    "Familiarity with command line interface"],

    curriculum: [
    {
      title: "React Fundamentals",
      duration: "8 hours",
      lessons: [
      { title: "Introduction to React", type: "video", duration: "15 min", preview: true },
      { title: "JSX and Components", type: "video", duration: "25 min", preview: false },
      { title: "Props and State", type: "video", duration: "30 min", preview: false },
      { title: "Practice Exercise", type: "quiz", duration: "10 min", preview: false }]

    },
    {
      title: "Advanced React Patterns",
      duration: "12 hours",
      lessons: [
      { title: "React Hooks Deep Dive", type: "video", duration: "45 min", preview: false },
      { title: "Custom Hooks", type: "video", duration: "35 min", preview: false },
      { title: "Context API", type: "video", duration: "40 min", preview: false }]

    }],

    sampleReviews: [
    {
      name: "Michael Rodriguez",
      avatar: "https://images.unsplash.com/photo-1724128195747-dd25cba7860f",
      avatarAlt: "Professional headshot of Hispanic man with short black hair in navy suit",
      rating: 5,
      date: "2 weeks ago",
      comment: "Excellent course! Sarah explains complex concepts in a very clear and practical way. The projects are challenging and really help solidify the learning."
    },
    {
      name: "Emily Johnson",
      avatar: "https://images.unsplash.com/photo-1600451210793-418b806816ac",
      avatarAlt: "Professional headshot of blonde woman with blue eyes in white blouse",
      rating: 5,
      date: "1 month ago",
      comment: "This course transformed my React skills. I went from beginner to confidently building production applications. Highly recommended!"
    }]

  },
  {
    id: 2,
    title: "Python for Data Science and Machine Learning Bootcamp",
    description: "Learn Python programming for data analysis, visualization, and machine learning. Master pandas, NumPy, matplotlib, and scikit-learn through hands-on projects.",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    imageAlt: "Python code on dark screen showing data analysis libraries and colorful data visualizations",
    category: "Data Science",
    difficulty: "Beginner",
    rating: 4.7,
    reviews: 8934,
    price: 0,
    originalPrice: null,
    duration: 35.0,
    lessons: 128,
    students: 67890,
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn"],
    instructor: {
      name: "Dr. James Wilson",
      title: "Data Scientist at Microsoft",
      avatar: "https://images.unsplash.com/photo-1713946598186-8e28275719b9",
      avatarAlt: "Professional headshot of middle-aged man with beard wearing glasses and dark suit",
      rating: 4.8,
      students: 89000,
      courses: 12,
      bio: "Dr. Wilson is a Senior Data Scientist at Microsoft with a PhD in Computer Science. He has published numerous research papers and has been teaching data science for over 10 years."
    },
    isNew: true,
    isBestseller: false,
    certificate: true,
    lifetime: true,
    projects: 6,
    learningOutcomes: [
    "Master Python programming fundamentals",
    "Perform data analysis with pandas and NumPy",
    "Create stunning visualizations with matplotlib and seaborn",
    "Build machine learning models with scikit-learn",
    "Work with real-world datasets and projects"],

    prerequisites: [
    "No prior programming experience required",
    "Basic understanding of mathematics and statistics helpful",
    "Computer with Python installation capability"]

  },
  {
    id: 3,
    title: "Full Stack JavaScript Development with Node.js and Express",
    description: "Build complete web applications using JavaScript on both frontend and backend. Learn Node.js, Express, MongoDB, and modern deployment strategies.",
    image: "https://images.unsplash.com/photo-1635114332743-719b5e0702b9",
    imageAlt: "Full stack development setup showing multiple monitors with JavaScript code and database schemas",
    category: "Web Development",
    difficulty: "Advanced",
    rating: 4.6,
    reviews: 5672,
    price: 129.99,
    originalPrice: 249.99,
    duration: 58.5,
    lessons: 203,
    students: 23456,
    technologies: ["JavaScript", "Node.js", "Express", "MongoDB", "React"],
    instructor: {
      name: "Alex Thompson",
      title: "Full Stack Engineer at Netflix",
      avatar: "https://images.unsplash.com/photo-1611695434398-4f4b330623e6",
      avatarAlt: "Professional headshot of young man with brown hair in casual blue shirt",
      rating: 4.7,
      students: 56000,
      courses: 6,
      bio: "Alex is a Full Stack Engineer at Netflix with expertise in JavaScript technologies. He has built scalable applications serving millions of users and loves sharing his knowledge."
    },
    isNew: false,
    isBestseller: true,
    certificate: true,
    lifetime: true,
    projects: 12
  },
  {
    id: 4,
    title: "iOS App Development with Swift and SwiftUI",
    description: "Create beautiful iOS applications using Swift and SwiftUI. Learn app architecture, Core Data, networking, and publish to the App Store.",
    image: "https://images.unsplash.com/photo-1517503733723-8ea1cf616798",
    imageAlt: "iPhone displaying colorful iOS app interface with Swift code visible on MacBook screen",
    category: "Mobile Development",
    difficulty: "Intermediate",
    rating: 4.9,
    reviews: 3421,
    price: 99.99,
    originalPrice: 179.99,
    duration: 28.0,
    lessons: 95,
    students: 15678,
    technologies: ["Swift", "SwiftUI", "Xcode", "Core Data", "UIKit"],
    instructor: {
      name: "Maria Garcia",
      title: "iOS Developer at Apple",
      avatar: "https://images.unsplash.com/photo-1694091758579-479a51c75d84",
      avatarAlt: "Professional headshot of Latina woman with long dark hair in professional attire",
      rating: 4.9,
      students: 34000,
      courses: 4,
      bio: "Maria is an iOS Developer at Apple with over 6 years of experience. She has worked on several flagship iOS applications and is passionate about teaching mobile development."
    },
    isNew: true,
    isBestseller: false,
    certificate: true,
    lifetime: true,
    projects: 5
  },
  {
    id: 5,
    title: "DevOps Engineering with AWS and Docker",
    description: "Master DevOps practices with AWS cloud services, Docker containerization, CI/CD pipelines, and infrastructure as code using Terraform.",
    image: "https://images.unsplash.com/photo-1593720218365-b2076cfdefee",
    imageAlt: "Cloud infrastructure diagram showing AWS services, Docker containers, and deployment pipelines",
    category: "DevOps",
    difficulty: "Advanced",
    rating: 4.5,
    reviews: 2156,
    price: 149.99,
    originalPrice: 299.99,
    duration: 45.0,
    lessons: 167,
    students: 12890,
    technologies: ["AWS", "Docker", "Kubernetes", "Terraform", "Jenkins"],
    instructor: {
      name: "David Kim",
      title: "DevOps Architect at Amazon",
      avatar: "https://images.unsplash.com/photo-1687256457585-3608dfa736c5",
      avatarAlt: "Professional headshot of Asian man with glasses in business casual attire",
      rating: 4.6,
      students: 28000,
      courses: 7,
      bio: "David is a DevOps Architect at Amazon with extensive experience in cloud infrastructure and automation. He has designed systems that handle millions of requests daily."
    },
    isNew: false,
    isBestseller: false,
    certificate: true,
    lifetime: true,
    projects: 10
  },
  {
    id: 6,
    title: "Machine Learning A-Z: Hands-On Python & R in Data Science",
    description: "Complete machine learning course covering supervised and unsupervised learning, deep learning, and natural language processing with practical projects.",
    image: "https://images.unsplash.com/photo-1487864484877-510ed36e1de2",
    imageAlt: "Machine learning visualization showing neural networks, data plots, and algorithm flowcharts",
    category: "Machine Learning",
    difficulty: "Intermediate",
    rating: 4.8,
    reviews: 15234,
    price: 79.99,
    originalPrice: 159.99,
    duration: 52.5,
    lessons: 189,
    students: 89456,
    technologies: ["Python", "R", "TensorFlow", "Scikit-learn", "Keras"],
    instructor: {
      name: "Dr. Lisa Anderson",
      title: "AI Research Scientist at DeepMind",
      avatar: "https://images.unsplash.com/photo-1704455304918-9096fc53e795",
      avatarAlt: "Professional headshot of blonde woman with blue eyes in lab coat",
      rating: 4.9,
      students: 156000,
      courses: 9,
      bio: "Dr. Anderson is an AI Research Scientist at DeepMind with a PhD in Machine Learning. She has published over 50 research papers and has been teaching ML for 8 years."
    },
    isNew: false,
    isBestseller: true,
    certificate: true,
    lifetime: true,
    projects: 15
  }];


  // Mock data for learning paths
  const mockLearningPaths = [
  {
    id: 1,
    title: "Full Stack Web Developer",
    description: "Complete journey from frontend to backend development. Master HTML, CSS, JavaScript, React, Node.js, and databases to become a versatile web developer.",
    icon: "Code",
    difficulty: "Beginner",
    courses: 8,
    duration: 6,
    progress: 25,
    skills: ["HTML/CSS", "JavaScript", "React", "Node.js", "MongoDB", "Git"],
    careers: ["Frontend Developer", "Backend Developer", "Full Stack Developer", "Web Application Developer"]
  },
  {
    id: 2,
    title: "Data Science Specialist",
    description: "Transform into a data science expert with Python, statistics, machine learning, and data visualization. Work with real datasets and build predictive models.",
    icon: "BarChart3",
    difficulty: "Intermediate",
    courses: 6,
    duration: 4,
    progress: 60,
    skills: ["Python", "Statistics", "Machine Learning", "Data Visualization", "SQL", "Pandas"],
    careers: ["Data Scientist", "Data Analyst", "Machine Learning Engineer", "Business Intelligence Analyst"]
  },
  {
    id: 3,
    title: "Mobile App Developer",
    description: "Build native and cross-platform mobile applications. Learn iOS development with Swift, Android with Kotlin, and React Native for cross-platform apps.",
    icon: "Smartphone",
    difficulty: "Intermediate",
    courses: 5,
    duration: 5,
    progress: 0,
    skills: ["Swift", "Kotlin", "React Native", "UI/UX Design", "App Store Optimization"],
    careers: ["iOS Developer", "Android Developer", "Mobile App Developer", "Cross-Platform Developer"]
  },
  {
    id: 4,
    title: "Cloud DevOps Engineer",
    description: "Master cloud infrastructure, containerization, and CI/CD pipelines. Learn AWS, Docker, Kubernetes, and infrastructure automation for scalable applications.",
    icon: "Cloud",
    difficulty: "Advanced",
    courses: 7,
    duration: 8,
    progress: 15,
    skills: ["AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "Monitoring"],
    careers: ["DevOps Engineer", "Cloud Architect", "Site Reliability Engineer", "Infrastructure Engineer"]
  }];


  // Search suggestions
  const searchSuggestions = [
  "React", "Python", "JavaScript", "Machine Learning", "Node.js", "AWS", "Data Science",
  "Web Development", "Mobile Development", "DevOps", "Full Stack", "Frontend", "Backend"];


  const handleToggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  const handleToggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    // Implement search logic here
  };

  const handleSortChange = (newSortBy) => {
    setSortBy(newSortBy);
    // Implement sorting logic here
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    // Implement filtering logic here
  };

  const handleClearFilters = () => {
    setFilters({
      difficulty: [],
      category: [],
      duration: [],
      technologies: [],
      features: [],
      priceRange: {}
    });
  };

  const handleCourseEnroll = (courseId) => {
    console.log('Enrolling in course:', courseId);
    // Implement enrollment logic here
  };

  const handleCoursePreview = (courseId) => {
    const course = mockCourses?.find((c) => c?.id === courseId);
    setPreviewCourse(course);
    setIsPreviewOpen(true);
  };

  const handleCourseCompare = (courseId) => {
    const course = mockCourses?.find((c) => c?.id === courseId);
    if (comparisonCourses?.find((c) => c?.id === courseId)) {
      setComparisonCourses(comparisonCourses?.filter((c) => c?.id !== courseId));
    } else if (comparisonCourses?.length < 3) {
      setComparisonCourses([...comparisonCourses, course]);
    }
  };

  const handleRemoveFromComparison = (courseId) => {
    setComparisonCourses(comparisonCourses?.filter((c) => c?.id !== courseId));
  };

  const handleClearComparison = () => {
    setComparisonCourses([]);
  };

  const handleViewPath = (pathId) => {
    console.log('Viewing learning path:', pathId);
    // Implement path viewing logic here
  };

  const handleStartPath = (pathId) => {
    console.log('Starting learning path:', pathId);
    // Implement path starting logic here
  };

  const filteredCourses = mockCourses; // Implement actual filtering logic

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex pt-16">
        <Sidebar
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={handleToggleSidebar} />

        
        <div className={`flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'ml-16' : 'ml-64'}`}>
          <div className="flex">
            {/* Filter Sidebar */}
            <div className="hidden lg:block w-80 flex-shrink-0">
              <FilterSidebar
                filters={filters}
                onFiltersChange={handleFiltersChange}
                onClearFilters={handleClearFilters}
                isOpen={true}
                onToggle={() => {}} />

            </div>

            {/* Mobile Filter Sidebar */}
            <FilterSidebar
              filters={filters}
              onFiltersChange={handleFiltersChange}
              onClearFilters={handleClearFilters}
              isOpen={isFilterOpen}
              onToggle={handleToggleFilter} />


            {/* Main Content */}
            <div className="flex-1 p-6">
              {/* Header Section */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-foreground mb-2">
                      Course Catalog
                    </h1>
                    <p className="text-muted-foreground">
                      Discover courses that will transform your career and unlock new opportunities
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={handleToggleFilter}
                    className="lg:hidden">

                    <Icon name="Filter" size={16} />
                    Filters
                  </Button>
                </div>

                {/* Search Bar */}
                <SearchBar
                  onSearch={handleSearch}
                  onSortChange={handleSortChange}
                  sortBy={sortBy}
                  suggestions={searchSuggestions} />

              </div>

              {/* View Toggle */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center bg-muted rounded-lg p-1">
                    <button
                      onClick={() => setActiveView('courses')}
                      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                      activeView === 'courses' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`
                      }>

                      <Icon name="BookOpen" size={16} className="inline mr-2" />
                      Courses
                    </button>
                    <button
                      onClick={() => setActiveView('paths')}
                      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                      activeView === 'paths' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`
                      }>

                      <Icon name="Route" size={16} className="inline mr-2" />
                      Learning Paths
                    </button>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {activeView === 'courses' ?
                    `${filteredCourses?.length} courses found` :
                    `${mockLearningPaths?.length} learning paths available`
                    }
                  </div>
                </div>
              </div>

              {/* Course Comparison */}
              {comparisonCourses?.length > 0 &&
              <div className="mb-8">
                  <CourseComparison
                  courses={comparisonCourses}
                  onRemoveCourse={handleRemoveFromComparison}
                  onClearAll={handleClearComparison}
                  onEnroll={handleCourseEnroll} />

                </div>
              }

              {/* Content Grid */}
              {activeView === 'courses' ?
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredCourses?.map((course) =>
                <CourseCard
                  key={course?.id}
                  course={course}
                  onEnroll={handleCourseEnroll}
                  onPreview={handleCoursePreview}
                  onCompare={handleCourseCompare}
                  isComparing={comparisonCourses?.some((c) => c?.id === course?.id)} />

                )}
                </div> :

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {mockLearningPaths?.map((path) =>
                <LearningPathCard
                  key={path?.id}
                  path={path}
                  onViewPath={handleViewPath}
                  onStartPath={handleStartPath} />

                )}
                </div>
              }

              {/* Load More Button */}
              <div className="flex justify-center mt-12">
                <Button
                  variant="outline"
                  size="lg"
                  className="hover-lift">

                  <Icon name="ChevronDown" size={16} />
                  Load More {activeView === 'courses' ? 'Courses' : 'Learning Paths'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Course Preview Modal */}
      <CoursePreviewModal
        course={previewCourse}
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        onEnroll={handleCourseEnroll} />

    </div>);

};

export default CourseCatalog;