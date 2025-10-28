import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const TestimonialCarousel = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
  {
    id: 1,
    name: "Sarah Chen",
    role: "Software Engineer at Google",
    previousRole: "Marketing Manager",
    image: "https://images.unsplash.com/photo-1684262855358-88f296a2cfc2",
    imageAlt: "Professional headshot of Asian woman with long black hair wearing white blazer and confident smile",
    videoThumbnail: "https://images.unsplash.com/photo-1628595556262-4cffd053a4bf",
    videoThumbnailAlt: "Professional woman in modern office setting speaking confidently to camera with Google office in background",
    quote: `"CodingNinjas transformed my entire career. In just 8 months, I went from marketing to landing my dream job at Google. The hands-on projects and mentorship made all the difference."`,
    salaryIncrease: "150%",
    timeToJob: "3 months after graduation",
    courseTaken: "Full Stack Web Development Bootcamp",
    rating: 5,
    location: "San Francisco, CA"
  },
  {
    id: 2,
    name: "Marcus Johnson",
    role: "Senior Data Scientist at Netflix",
    previousRole: "Financial Analyst",
    image: "https://images.unsplash.com/photo-1530531616916-f128874c4685",
    imageAlt: "Professional portrait of African American man with short beard wearing dark suit and confident expression",
    videoThumbnail: "https://images.unsplash.com/photo-1581089781785-603411fa81e5",
    videoThumbnailAlt: "Data scientist working with multiple monitors showing complex data visualizations and machine learning models",
    quote: `"The Python for Data Science course opened doors I never imagined. The real-world projects prepared me perfectly for Netflix's interview process. Best investment I've ever made."`,
    salaryIncrease: "200%",
    timeToJob: "2 months after graduation",
    courseTaken: "Python for Data Science & AI",
    rating: 5,
    location: "Los Angeles, CA"
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Mobile App Developer at Spotify",
    previousRole: "Graphic Designer",
    image: "https://images.unsplash.com/photo-1684262855358-88f296a2cfc2",
    imageAlt: "Professional portrait of young woman with blonde hair wearing blue blazer and warm smile",
    videoThumbnail: "https://images.unsplash.com/photo-1589700329490-73e2a07a9c51",
    videoThumbnailAlt: "Mobile app developer working on smartphone interfaces with React Native code visible on laptop screen",
    quote: `"Coming from a design background, I was nervous about coding. The supportive community and step-by-step approach made learning React Native enjoyable and achievable."`,
    salaryIncrease: "120%",
    timeToJob: "4 months after graduation",
    courseTaken: "Mobile App Development with React Native",
    rating: 5,
    location: "New York, NY"
  },
  {
    id: 4,
    name: "David Kim",
    role: "DevOps Engineer at Amazon",
    previousRole: "IT Support Specialist",
    image: "https://images.unsplash.com/photo-1573879029680-ef2d3b800dbd",
    imageAlt: "Professional headshot of Asian man with glasses wearing navy suit in modern tech office environment",
    videoThumbnail: "https://images.unsplash.com/photo-1606150119019-4c46ad539cab",
    videoThumbnailAlt: "DevOps engineer working with cloud infrastructure dashboards and monitoring systems on multiple screens",
    quote: `"The Advanced System Design course was exactly what I needed to level up. The instructors' industry experience and real-world examples helped me ace Amazon's technical interviews."`,
    salaryIncrease: "180%",
    timeToJob: "1 month after graduation",
    courseTaken: "Advanced System Design & Architecture",
    rating: 5,
    location: "Seattle, WA"
  }];


  // Auto-advance testimonials
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials?.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials?.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials?.length);
    setIsAutoPlaying(false);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials?.length) % testimonials?.length);
    setIsAutoPlaying(false);
  };

  const goToTestimonial = (index) => {
    setCurrentTestimonial(index);
    setIsAutoPlaying(false);
  };

  const current = testimonials?.[currentTestimonial];

  return (
    <section className="py-20 bg-gradient-to-br from-background to-muted/20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Icon name="Users" size={16} />
            <span>Join a Community of Coding Warriors</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Success Stories from{' '}
            <span className="text-transparent bg-gradient-to-r from-success to-brand-cyan bg-clip-text">
              Career Changers
            </span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Real students, real transformations. See how our graduates landed jobs at top tech companies 
            and increased their salaries by up to 200%.
          </p>
        </div>

        {/* Main Testimonial */}
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Video/Image Section */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden holographic-card">
                <Image
                  src={current?.videoThumbnail}
                  alt={current?.videoThumbnailAlt}
                  className="w-full aspect-video object-cover" />

                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <button className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white transition-all duration-300 hover-lift">
                    <Icon name="Play" size={24} className="text-brand-dark ml-1" />
                  </button>
                </div>

                {/* Success Badge */}
                <div className="absolute top-4 right-4 bg-success text-success-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  +{current?.salaryIncrease} Salary
                </div>
              </div>

              {/* Career Transition Timeline */}
              <div className="mt-6 bg-card rounded-lg p-4 border border-border">
                <div className="flex items-center justify-between text-sm">
                  <div className="text-center">
                    <div className="text-muted-foreground">Before</div>
                    <div className="font-semibold">{current?.previousRole}</div>
                  </div>
                  <div className="flex-1 mx-4">
                    <div className="h-px bg-gradient-to-r from-muted via-brand-cyan to-success"></div>
                    <div className="text-center text-xs text-muted-foreground mt-1">
                      {current?.timeToJob}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-muted-foreground">After</div>
                    <div className="font-semibold text-success">{current?.role}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial Content */}
            <div className="space-y-6">
              {/* Quote */}
              <div className="relative">
                <Icon
                  name="Quote"
                  size={48}
                  className="text-brand-cyan/20 absolute -top-4 -left-2" />

                <blockquote className="text-xl md:text-2xl leading-relaxed font-medium relative z-10">
                  {current?.quote}
                </blockquote>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1">
                {[...Array(current?.rating)]?.map((_, i) =>
                <Icon
                  key={i}
                  name="Star"
                  size={20}
                  className="text-brand-amber fill-current" />

                )}
              </div>

              {/* Author Info */}
              <div className="flex items-center space-x-4">
                <Image
                  src={current?.image}
                  alt={current?.imageAlt}
                  className="w-16 h-16 rounded-full object-cover border-2 border-brand-cyan" />

                <div>
                  <div className="text-lg font-bold">{current?.name}</div>
                  <div className="text-brand-cyan font-medium">{current?.role}</div>
                  <div className="text-sm text-muted-foreground">{current?.location}</div>
                </div>
              </div>

              {/* Course Info */}
              <div className="bg-muted/50 rounded-lg p-4">
                <div className="text-sm text-muted-foreground mb-1">Course Completed</div>
                <div className="font-semibold">{current?.courseTaken}</div>
              </div>

              {/* CTA */}
              <div className="pt-4">
                <Button
                  variant="default"
                  size="lg"
                  className="bg-brand-amber hover:bg-brand-amber/90 text-black font-semibold"
                  iconName="ArrowRight"
                  iconPosition="right">

                  Start Your Transformation
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center mt-12 space-x-6">
          {/* Previous Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={prevTestimonial}
            className="hover:bg-muted">

            <Icon name="ChevronLeft" size={20} />
          </Button>

          {/* Dots Indicator */}
          <div className="flex space-x-2">
            {testimonials?.map((_, index) =>
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentTestimonial ?
              'bg-brand-cyan scale-125' : 'bg-muted hover:bg-muted-foreground/50'}`
              } />

            )}
          </div>

          {/* Next Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={nextTestimonial}
            className="hover:bg-muted">

            <Icon name="ChevronRight" size={20} />
          </Button>
        </div>

        {/* Additional Success Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-bold text-success mb-2">94%</div>
            <div className="text-sm text-muted-foreground">Job Placement Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-brand-cyan mb-2">$85K</div>
            <div className="text-sm text-muted-foreground">Average Starting Salary</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-brand-magenta mb-2">3.2x</div>
            <div className="text-sm text-muted-foreground">Average Salary Increase</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-brand-amber mb-2">180</div>
            <div className="text-sm text-muted-foreground">Hiring Partners</div>
          </div>
        </div>
      </div>
    </section>);

};

export default TestimonialCarousel;