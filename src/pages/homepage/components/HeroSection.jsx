import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const HeroSection = () => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [stats, setStats] = useState({
    students: 0,
    courses: 0,
    projects: 0,
    jobPlacements: 0
  });

  const heroVideos = [
  {
    id: 1,
    title: "Full Stack Development",
    thumbnail: "https://images.unsplash.com/photo-1714599011263-a2605fc2b94f",
    thumbnailAlt: "Close-up of computer screen showing colorful code syntax highlighting with multiple programming languages"
  },
  {
    id: 2,
    title: "Data Science & AI",
    thumbnail: "https://images.unsplash.com/photo-1504868481965-a7679ed88ac1",
    thumbnailAlt: "Modern laptop displaying data visualization charts and graphs on dark background with coding environment"
  },
  {
    id: 3,
    title: "Mobile App Development",
    thumbnail: "https://images.unsplash.com/photo-1595846870485-df6f64d1e510",
    thumbnailAlt: "Smartphone and tablet showing mobile app interfaces with clean design and development tools in background"
  }];


  // Animate stats on component mount
  useEffect(() => {
    const targetStats = {
      students: 150000,
      courses: 500,
      projects: 25000,
      jobPlacements: 12000
    };

    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;

    let currentStep = 0;
    const interval = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setStats({
        students: Math.floor(targetStats?.students * progress),
        courses: Math.floor(targetStats?.courses * progress),
        projects: Math.floor(targetStats?.projects * progress),
        jobPlacements: Math.floor(targetStats?.jobPlacements * progress)
      });

      if (currentStep >= steps) {
        clearInterval(interval);
        setStats(targetStats);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, []);

  // Auto-rotate hero videos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentVideoIndex((prev) => (prev + 1) % heroVideos?.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [heroVideos?.length]);

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background via-muted/20 to-background overflow-hidden">
      {/* Neural Network Background */}
      <div className="absolute inset-0 neural-network-bg">
        <div className="absolute top-20 left-10 w-4 h-4 bg-brand-cyan rounded-full pulse-node opacity-60" />
        <div className="absolute top-40 right-20 w-3 h-3 bg-brand-magenta rounded-full pulse-node-delayed opacity-40" />
        <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-accent rounded-full pulse-node-delayed-2 opacity-50" />
        <div className="absolute bottom-20 right-1/3 w-5 h-5 bg-brand-amber rounded-full pulse-node opacity-30" />
      </div>
      <div className="relative z-10 container mx-auto px-4 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-brand-cyan/10 text-brand-cyan px-4 py-2 rounded-full text-sm font-medium">
                <Icon name="Zap" size={16} />
                <span>Transform Your Career Through Code</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Become a{' '}
                <span className="text-transparent bg-gradient-to-r from-brand-cyan via-brand-magenta to-brand-amber bg-clip-text">
                  Coding Warrior
                </span>
                <br />
                in 2025
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
                Join 150,000+ students mastering programming through hands-on projects, 
                real-world challenges, and industry-expert mentorship. From zero to hero in just months.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="default"
                size="lg"
                className="bg-brand-amber hover:bg-brand-amber/90 text-black font-semibold cta-pulse"
                iconName="Rocket"
                iconPosition="left">

                Start Free Trial
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-brand-cyan text-brand-cyan hover:bg-brand-cyan/10"
                iconName="Play"
                iconPosition="left">

                Watch Demo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-brand-cyan">
                  {stats?.students?.toLocaleString()}+
                </div>
                <div className="text-sm text-muted-foreground">Students</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-brand-magenta">
                  {stats?.courses}+
                </div>
                <div className="text-sm text-muted-foreground">Courses</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-accent">
                  {stats?.projects?.toLocaleString()}+
                </div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-brand-amber">
                  {stats?.jobPlacements?.toLocaleString()}+
                </div>
                <div className="text-sm text-muted-foreground">Job Placements</div>
              </div>
            </div>
          </div>

          {/* Right Content - Video Showcase */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden holographic-card">
              <div className="aspect-video bg-gradient-to-br from-brand-dark to-brand-charcoal">
                <Image
                  src={heroVideos?.[currentVideoIndex]?.thumbnail}
                  alt={heroVideos?.[currentVideoIndex]?.thumbnailAlt}
                  className="w-full h-full object-cover" />

                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <button className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-all duration-300 hover-lift">
                    <Icon name="Play" size={32} className="text-brand-dark ml-1" />
                  </button>
                </div>
              </div>
              
              {/* Video Navigation Dots */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {heroVideos?.map((_, index) =>
                <button
                  key={index}
                  onClick={() => setCurrentVideoIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentVideoIndex ?
                  'bg-brand-cyan' : 'bg-white/50 hover:bg-white/70'}`
                  } />

                )}
              </div>
            </div>

            {/* Floating Achievement Cards */}
            <div className="absolute -top-6 -right-6 bg-card border border-border rounded-lg p-4 shadow-lg achievement-glow">
              <div className="flex items-center space-x-2">
                <Icon name="Trophy" size={20} className="text-brand-amber" />
                <div>
                  <div className="text-sm font-semibold">Sarah Chen</div>
                  <div className="text-xs text-muted-foreground">Just got hired at Google!</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-lg p-4 shadow-lg">
              <div className="flex items-center space-x-2">
                <Icon name="Code" size={20} className="text-brand-cyan" />
                <div>
                  <div className="text-sm font-semibold">1,247 students</div>
                  <div className="text-xs text-muted-foreground">coding right now</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <Icon name="ChevronDown" size={24} className="text-muted-foreground" />
        </div>
      </div>
    </section>);

};

export default HeroSection;