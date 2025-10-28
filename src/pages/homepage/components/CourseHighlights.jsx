import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const CourseHighlights = () => {
  const [activeCategory, setActiveCategory] = useState('trending');

  const categories = [
  { id: 'trending', name: 'Trending Now', icon: 'TrendingUp' },
  { id: 'beginner', name: 'Beginner Friendly', icon: 'BookOpen' },
  { id: 'advanced', name: 'Advanced', icon: 'Zap' },
  { id: 'bootcamp', name: 'Bootcamps', icon: 'Rocket' }];


  const courseData = {
    trending: [
    {
      id: 1,
      title: "Full Stack Web Development Bootcamp",
      instructor: "Alex Rodriguez",
      instructorImage: "https://images.unsplash.com/photo-1588178457501-31b7688a41a0",
      instructorImageAlt: "Professional headshot of Hispanic man with short dark hair and friendly smile wearing navy blazer",
      thumbnail: "https://images.unsplash.com/photo-1542546068979-b6affb46ea8f",
      thumbnailAlt: "Modern workspace with multiple monitors displaying colorful web development code and design interfaces",
      duration: "16 weeks",
      students: 12847,
      rating: 4.9,
      price: 299,
      level: "Beginner to Advanced",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      description: "Master modern web development from frontend to backend with hands-on projects and real-world applications."
    },
    {
      id: 2,
      title: "Python for Data Science & AI",
      instructor: "Dr. Sarah Kim",
      instructorImage: "https://images.unsplash.com/photo-1733685372667-ede9360e57cb",
      instructorImageAlt: "Professional portrait of Asian woman with long black hair wearing white lab coat and glasses",
      thumbnail: "https://images.unsplash.com/photo-1670681423906-0ee3ca2da3ae",
      thumbnailAlt: "Computer screen showing Python code with data visualization charts and machine learning algorithms",
      duration: "12 weeks",
      students: 8934,
      rating: 4.8,
      price: 249,
      level: "Intermediate",
      technologies: ["Python", "Pandas", "TensorFlow", "Jupyter"],
      description: "Dive deep into data analysis, machine learning, and AI with Python's most powerful libraries."
    },
    {
      id: 3,
      title: "Mobile App Development with React Native",
      instructor: "Marcus Johnson",
      instructorImage: "https://images.unsplash.com/photo-1585066047759-3438c34cf676",
      instructorImageAlt: "Professional headshot of African American man with short beard wearing dark suit and confident expression",
      thumbnail: "https://images.unsplash.com/photo-1665735373302-5eea4d200055",
      thumbnailAlt: "Smartphone and tablet displaying mobile app interfaces with React Native development environment on laptop",
      duration: "10 weeks",
      students: 6721,
      rating: 4.7,
      price: 199,
      level: "Intermediate",
      technologies: ["React Native", "JavaScript", "Firebase", "Redux"],
      description: "Build cross-platform mobile apps for iOS and Android using React Native and modern development practices."
    }],

    beginner: [
    {
      id: 4,
      title: "Programming Fundamentals with JavaScript",
      instructor: "Emma Wilson",
      instructorImage: "https://images.unsplash.com/photo-1684262855358-88f296a2cfc2",
      instructorImageAlt: "Professional portrait of young woman with blonde hair wearing blue blazer and warm smile",
      thumbnail: "https://images.unsplash.com/photo-1550063873-ab792950096b",
      thumbnailAlt: "Beginner-friendly coding tutorial on laptop screen showing JavaScript basics with colorful syntax highlighting",
      duration: "8 weeks",
      students: 15432,
      rating: 4.9,
      price: 149,
      level: "Complete Beginner",
      technologies: ["JavaScript", "HTML", "CSS", "Git"],
      description: "Start your coding journey with JavaScript fundamentals and build your first interactive web applications."
    }],

    advanced: [
    {
      id: 5,
      title: "Advanced System Design & Architecture",
      instructor: "David Chen",
      instructorImage: "https://images.unsplash.com/photo-1735653194261-040d376e0658",
      instructorImageAlt: "Professional headshot of Asian man with glasses wearing dark suit in modern office setting",
      thumbnail: "https://images.unsplash.com/photo-1580983558189-84200466afb8",
      thumbnailAlt: "Complex system architecture diagram on whiteboard showing microservices and cloud infrastructure design",
      duration: "14 weeks",
      students: 3245,
      rating: 4.8,
      price: 399,
      level: "Expert",
      technologies: ["Microservices", "AWS", "Docker", "Kubernetes"],
      description: "Master large-scale system design patterns used by top tech companies like Google, Amazon, and Netflix."
    }],

    bootcamp: [
    {
      id: 6,
      title: "Complete Software Engineer Bootcamp",
      instructor: "Team of 8 Experts",
      instructorImage: "https://images.unsplash.com/photo-1612759408647-c5952afe36aa",
      instructorImageAlt: "Group photo of diverse team of software engineering instructors in modern classroom setting",
      thumbnail: "https://images.unsplash.com/photo-1682371693398-5966063729ad",
      thumbnailAlt: "Intensive coding bootcamp classroom with students working on laptops and instructor presenting on large screen",
      duration: "24 weeks",
      students: 2156,
      rating: 4.9,
      price: 799,
      level: "Zero to Hero",
      technologies: ["Full Stack", "Algorithms", "System Design", "Career Prep"],
      description: "Comprehensive bootcamp covering everything from coding basics to landing your first software engineering job."
    }]

  };

  const currentCourses = courseData?.[activeCategory] || [];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="BookOpen" size={16} />
            <span>Learn by Building Real Projects</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Choose Your{' '}
            <span className="text-transparent bg-gradient-to-r from-brand-cyan to-accent bg-clip-text">
              Learning Path
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From beginner-friendly courses to advanced bootcamps, find the perfect program 
            to accelerate your coding journey and land your dream tech job.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories?.map((category) =>
          <button
            key={category?.id}
            onClick={() => setActiveCategory(category?.id)}
            className={`
                flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 hover-lift
                ${activeCategory === category?.id ?
            'bg-primary text-primary-foreground shadow-lg' :
            'bg-card text-muted-foreground hover:text-foreground hover:bg-muted'}
              `
            }>

              <Icon name={category?.icon} size={18} />
              <span>{category?.name}</span>
            </button>
          )}
        </div>

        {/* Course Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentCourses?.map((course) =>
          <div
            key={course?.id}
            className="bg-card rounded-2xl overflow-hidden border border-border hover-lift holographic-card">

              {/* Course Thumbnail */}
              <div className="relative">
                <Image
                src={course?.thumbnail}
                alt={course?.thumbnailAlt}
                className="w-full h-48 object-cover" />

                <div className="absolute top-4 left-4">
                  <span className="bg-brand-amber text-black px-3 py-1 rounded-full text-sm font-semibold">
                    {course?.level}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="flex items-center space-x-1 bg-black/70 text-white px-2 py-1 rounded-full text-sm">
                    <Icon name="Star" size={14} className="text-brand-amber fill-current" />
                    <span>{course?.rating}</span>
                  </div>
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3 line-clamp-2">
                  {course?.title}
                </h3>
                
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {course?.description}
                </p>

                {/* Instructor */}
                <div className="flex items-center space-x-3 mb-4">
                  <Image
                  src={course?.instructorImage}
                  alt={course?.instructorImageAlt}
                  className="w-10 h-10 rounded-full object-cover" />

                  <div>
                    <div className="text-sm font-medium">{course?.instructor}</div>
                    <div className="text-xs text-muted-foreground">Instructor</div>
                  </div>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {course?.technologies?.slice(0, 3)?.map((tech) =>
                <span
                  key={tech}
                  className="bg-muted text-muted-foreground px-2 py-1 rounded text-xs">

                      {tech}
                    </span>
                )}
                  {course?.technologies?.length > 3 &&
                <span className="text-xs text-muted-foreground">
                      +{course?.technologies?.length - 3} more
                    </span>
                }
                </div>

                {/* Course Stats */}
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={14} />
                      <span>{course?.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Users" size={14} />
                      <span>{course?.students?.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-bold text-brand-cyan">
                      ${course?.price}
                    </span>
                    <span className="text-sm text-muted-foreground ml-1">
                      /course
                    </span>
                  </div>
                  <Button
                  variant="default"
                  size="sm"
                  className="bg-primary hover:bg-primary/90">

                    Enroll Now
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* View All Courses CTA */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="border-brand-cyan text-brand-cyan hover:bg-brand-cyan/10"
            iconName="ArrowRight"
            iconPosition="right">

            View All 500+ Courses
          </Button>
        </div>
      </div>
    </section>);

};

export default CourseHighlights;