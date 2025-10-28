import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const CommunityActivity = () => {
  const [activeTab, setActiveTab] = useState('recent');
  const [liveCount, setLiveCount] = useState(1247);

  const tabs = [
  { id: 'recent', name: 'Recent Activity', icon: 'Activity' },
  { id: 'achievements', name: 'Achievements', icon: 'Trophy' },
  { id: 'projects', name: 'Projects', icon: 'Code' },
  { id: 'discussions', name: 'Discussions', icon: 'MessageCircle' }];


  const activityData = {
    recent: [
    {
      id: 1,
      type: 'job_placement',
      user: {
        name: "Alex Chen",
        avatar: "https://images.unsplash.com/photo-1558356811-8e77884f44d3",
        avatarAlt: "Professional headshot of Asian man with glasses wearing navy suit and confident smile"
      },
      action: "just got hired as a Software Engineer at",
      company: "Microsoft",
      companyLogo: "https://images.unsplash.com/photo-1659889820640-9ea91c7950c3",
      companyLogoAlt: "Microsoft company logo in blue and white colors",
      timestamp: "2 minutes ago",
      icon: "Briefcase",
      color: "text-success"
    },
    {
      id: 2,
      type: 'project_completion',
      user: {
        name: "Sarah Kim",
        avatar: "https://images.unsplash.com/photo-1698333338984-4dfef1bbcf23",
        avatarAlt: "Professional portrait of Asian woman with long black hair wearing white blazer"
      },
      action: "completed the project",
      project: "E-commerce React App",
      description: "Built a full-stack e-commerce platform with payment integration",
      timestamp: "5 minutes ago",
      icon: "CheckCircle",
      color: "text-brand-cyan"
    },
    {
      id: 3,
      type: 'course_completion',
      user: {
        name: "Marcus Johnson",
        avatar: "https://images.unsplash.com/photo-1585066047759-3438c34cf676",
        avatarAlt: "Professional headshot of African American man with short beard wearing dark suit"
      },
      action: "completed",
      course: "Advanced React Patterns",
      badge: "React Master",
      timestamp: "12 minutes ago",
      icon: "BookOpen",
      color: "text-brand-magenta"
    },
    {
      id: 4,
      type: 'community_help',
      user: {
        name: "Emily Rodriguez",
        avatar: "https://images.unsplash.com/photo-1684262855358-88f296a2cfc2",
        avatarAlt: "Professional portrait of young woman with blonde hair wearing blue blazer"
      },
      action: "helped solve a coding challenge in",
      topic: "JavaScript Algorithms",
      helpCount: 15,
      timestamp: "18 minutes ago",
      icon: "Users",
      color: "text-accent"
    }],

    achievements: [
    {
      id: 1,
      user: {
        name: "David Park",
        avatar: "https://images.unsplash.com/photo-1680602239323-da8299c5a7ba",
        avatarAlt: "Professional headshot of Asian man with glasses in modern office setting"
      },
      achievement: "100 Day Coding Streak",
      description: "Coded every day for 100 consecutive days",
      badge: "🔥",
      timestamp: "1 hour ago"
    },
    {
      id: 2,
      user: {
        name: "Lisa Wang",
        avatar: "https://images.unsplash.com/photo-1668049221607-1f2df20621cc",
        avatarAlt: "Professional portrait of Asian woman with short black hair wearing business attire"
      },
      achievement: "First Pull Request Merged",
      description: "Successfully contributed to an open source project",
      badge: "🚀",
      timestamp: "2 hours ago"
    }],

    projects: [
    {
      id: 1,
      user: {
        name: "James Wilson",
        avatar: "https://images.unsplash.com/photo-1632866892073-0b6bfafb2947",
        avatarAlt: "Professional headshot of Caucasian man with brown hair wearing casual shirt"
      },
      project: "AI-Powered Task Manager",
      description: "Built with React, Node.js, and OpenAI API",
      likes: 42,
      comments: 8,
      timestamp: "3 hours ago",
      thumbnail: "https://images.unsplash.com/photo-1712002641124-2950ba667e78",
      thumbnailAlt: "Screenshot of modern task management app interface with AI features and clean design"
    }],

    discussions: [
    {
      id: 1,
      user: {
        name: "Rachel Green",
        avatar: "https://images.unsplash.com/photo-1708789353435-9c9f05f5b01b",
        avatarAlt: "Professional portrait of woman with curly brown hair wearing professional attire"
      },
      topic: "Best practices for React state management?",
      replies: 23,
      lastReply: "5 minutes ago",
      tags: ["React", "State Management", "Redux"]
    }]

  };

  // Simulate live user count updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCount((prev) => prev + Math.floor(Math.random() * 3) - 1);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentData = activityData?.[activeTab] || [];

  const renderActivityItem = (item) => {
    switch (item?.type) {
      case 'job_placement':
        return (
          <div className="flex items-start space-x-3 p-4 bg-card rounded-lg border border-border hover-lift">
            <Image
              src={item?.user?.avatar}
              alt={item?.user?.avatarAlt}
              className="w-10 h-10 rounded-full object-cover" />

            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name={item?.icon} size={16} className={item?.color} />
                <span className="text-sm text-muted-foreground">{item?.timestamp}</span>
              </div>
              <p className="text-sm">
                <span className="font-semibold">{item?.user?.name}</span> {item?.action}{' '}
                <span className="font-semibold text-success">{item?.company}</span>
              </p>
            </div>
            <div className="achievement-glow p-2 rounded">
              <Icon name="Briefcase" size={20} className="text-success" />
            </div>
          </div>);


      case 'project_completion':
        return (
          <div className="flex items-start space-x-3 p-4 bg-card rounded-lg border border-border hover-lift">
            <Image
              src={item?.user?.avatar}
              alt={item?.user?.avatarAlt}
              className="w-10 h-10 rounded-full object-cover" />

            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name={item?.icon} size={16} className={item?.color} />
                <span className="text-sm text-muted-foreground">{item?.timestamp}</span>
              </div>
              <p className="text-sm">
                <span className="font-semibold">{item?.user?.name}</span> {item?.action}{' '}
                <span className="font-semibold text-brand-cyan">{item?.project}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">{item?.description}</p>
            </div>
            <Icon name="CheckCircle" size={20} className="text-brand-cyan" />
          </div>);


      case 'course_completion':
        return (
          <div className="flex items-start space-x-3 p-4 bg-card rounded-lg border border-border hover-lift">
            <Image
              src={item?.user?.avatar}
              alt={item?.user?.avatarAlt}
              className="w-10 h-10 rounded-full object-cover" />

            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name={item?.icon} size={16} className={item?.color} />
                <span className="text-sm text-muted-foreground">{item?.timestamp}</span>
              </div>
              <p className="text-sm">
                <span className="font-semibold">{item?.user?.name}</span> {item?.action}{' '}
                <span className="font-semibold text-brand-magenta">{item?.course}</span>
              </p>
              <div className="flex items-center space-x-2 mt-2">
                <span className="bg-brand-magenta/10 text-brand-magenta px-2 py-1 rounded text-xs font-medium">
                  {item?.badge}
                </span>
              </div>
            </div>
            <Icon name="Award" size={20} className="text-brand-magenta" />
          </div>);


      case 'community_help':
        return (
          <div className="flex items-start space-x-3 p-4 bg-card rounded-lg border border-border hover-lift">
            <Image
              src={item?.user?.avatar}
              alt={item?.user?.avatarAlt}
              className="w-10 h-10 rounded-full object-cover" />

            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-1">
                <Icon name={item?.icon} size={16} className={item?.color} />
                <span className="text-sm text-muted-foreground">{item?.timestamp}</span>
              </div>
              <p className="text-sm">
                <span className="font-semibold">{item?.user?.name}</span> {item?.action}{' '}
                <span className="font-semibold text-accent">{item?.topic}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Helped {item?.helpCount} students solve their coding problems
              </p>
            </div>
            <Icon name="Heart" size={20} className="text-accent" />
          </div>);


      default:
        return null;
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-brand-magenta/10 text-brand-magenta px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Users" size={16} />
            <span>Live Community Activity</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join{' '}
            <span className="text-transparent bg-gradient-to-r from-brand-magenta to-brand-cyan bg-clip-text">
              150,000+ Coding Warriors
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
            Be part of a thriving community where students help each other grow, 
            celebrate achievements, and land dream jobs together.
          </p>

          {/* Live Activity Indicator */}
          <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-success rounded-full pulse-node" />
            <span className="text-sm font-medium">
              {liveCount?.toLocaleString()} students coding right now
            </span>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Activity Feed */}
            <div className="lg:col-span-2">
              {/* Tab Navigation */}
              <div className="flex flex-wrap gap-2 mb-6">
                {tabs?.map((tab) =>
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`
                      flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300
                      ${activeTab === tab?.id ?
                  'bg-primary text-primary-foreground' :
                  'bg-muted text-muted-foreground hover:text-foreground hover:bg-muted/80'}
                    `
                  }>

                    <Icon name={tab?.icon} size={16} />
                    <span className="text-sm">{tab?.name}</span>
                  </button>
                )}
              </div>

              {/* Activity Items */}
              <div className="space-y-4">
                {currentData?.map((item) =>
                <div key={item?.id}>
                    {renderActivityItem(item)}
                  </div>
                )}
              </div>

              {/* Load More */}
              <div className="text-center mt-8">
                <Button variant="outline" size="sm">
                  Load More Activity
                </Button>
              </div>
            </div>

            {/* Community Stats Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <div className="bg-card rounded-2xl p-6 border border-border holographic-card">
                <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
                  <Icon name="TrendingUp" size={20} className="text-brand-cyan" />
                  <span>Community Stats</span>
                </h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Active Today</span>
                    <span className="font-semibold text-brand-cyan">12,847</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Projects Shared</span>
                    <span className="font-semibold text-brand-magenta">1,234</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Questions Answered</span>
                    <span className="font-semibold text-accent">5,678</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Jobs This Week</span>
                    <span className="font-semibold text-success">89</span>
                  </div>
                </div>
              </div>

              {/* Trending Topics */}
              <div className="bg-card rounded-2xl p-6 border border-border">
                <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
                  <Icon name="Hash" size={20} className="text-brand-magenta" />
                  <span>Trending Topics</span>
                </h3>
                
                <div className="space-y-3">
                  {[
                  { tag: 'React Hooks', count: 234 },
                  { tag: 'Python AI', count: 189 },
                  { tag: 'System Design', count: 156 },
                  { tag: 'Job Interview', count: 142 },
                  { tag: 'Open Source', count: 98 }]?.
                  map((topic, index) =>
                  <div key={index} className="flex justify-between items-center">
                      <span className="text-sm font-medium">#{topic?.tag}</span>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                        {topic?.count}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Join Community CTA */}
              <div className="bg-gradient-to-br from-brand-cyan/10 to-brand-magenta/10 rounded-2xl p-6 border border-brand-cyan/20">
                <div className="text-center space-y-4">
                  <Icon name="Users" size={32} className="text-brand-cyan mx-auto" />
                  <h3 className="text-lg font-bold">Join the Discussion</h3>
                  <p className="text-sm text-muted-foreground">
                    Connect with fellow coders, share your projects, and get help when you need it.
                  </p>
                  <Button
                    variant="default"
                    size="sm"
                    fullWidth
                    className="bg-brand-cyan hover:bg-brand-cyan/90 text-white">

                    Join Community
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default CommunityActivity;