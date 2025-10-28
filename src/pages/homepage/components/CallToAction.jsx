import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CallToAction = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [countdown, setCountdown] = useState(0);

  // Simulate limited time offer countdown
  useEffect(() => {
    const targetTime = new Date()?.getTime() + (7 * 24 * 60 * 60 * 1000); // 7 days from now
    
    const interval = setInterval(() => {
      const now = new Date()?.getTime();
      const distance = targetTime - now;
      
      if (distance > 0) {
        setCountdown(distance);
      } else {
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (time) => {
    const days = Math.floor(time / (1000 * 60 * 60 * 24));
    const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((time % (1000 * 60)) / 1000);
    
    return { days, hours, minutes, seconds };
  };

  const timeLeft = formatTime(countdown);

  const handleEmailSubmit = (e) => {
    e?.preventDefault();
    if (email) {
      setIsSubmitted(true);
      // Simulate API call
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  const benefits = [
    {
      icon: "Zap",
      title: "Instant Access",
      description: "Start coding immediately with our browser-based IDE"
    },
    {
      icon: "Users",
      title: "Community Support",
      description: "Join 150,000+ students and get help 24/7"
    },
    {
      icon: "Award",
      title: "Industry Certificates",
      description: "Earn credentials recognized by top tech companies"
    },
    {
      icon: "Briefcase",
      title: "Job Guarantee",
      description: "94% job placement rate or get your money back"
    }
  ];

  const testimonialQuotes = [
    {
      quote: "Best investment I ever made for my career",
      author: "Sarah Chen, Google Engineer"
    },
    {
      quote: "Went from zero to hired in 6 months",
      author: "Marcus Johnson, Netflix Data Scientist"
    },
    {
      quote: "The community support is incredible",
      author: "Emily Rodriguez, Spotify Developer"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-brand-dark via-brand-charcoal to-brand-dark text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-brand-cyan/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-brand-magenta/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-brand-amber/5 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Limited Time Offer Badge */}
          <div className="inline-flex items-center space-x-2 bg-brand-amber text-black px-4 py-2 rounded-full text-sm font-bold mb-8 cta-pulse">
            <Icon name="Clock" size={16} />
            <span>Limited Time: 50% OFF First Month</span>
          </div>

          {/* Main Headline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Transform Your Career
            <br />
            <span className="text-transparent bg-gradient-to-r from-brand-cyan via-brand-magenta to-brand-amber bg-clip-text">
              Start Coding Today
            </span>
          </h2>

          <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto">
            Join 150,000+ students who've landed jobs at Google, Microsoft, Netflix, and more. 
            Your coding journey starts with a single click.
          </p>

          {/* Countdown Timer */}
          {countdown > 0 && (
            <div className="flex justify-center space-x-4 mb-8">
              {Object.entries(timeLeft)?.map(([unit, value]) => (
                <div key={unit} className="text-center">
                  <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 min-w-[60px]">
                    <div className="text-2xl font-bold text-brand-cyan">
                      {value?.toString()?.padStart(2, '0')}
                    </div>
                    <div className="text-xs text-white/60 uppercase">
                      {unit}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Email Signup Form */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-12 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Start Your Free Trial Today
            </h3>
            <p className="text-white/80 mb-6">
              No credit card required. Cancel anytime. Full access to all courses.
            </p>

            {!isSubmitted ? (
              <form onSubmit={handleEmailSubmit} className="space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e?.target?.value)}
                    className="flex-1 bg-white/20 border-white/30 text-white placeholder:text-white/60"
                    required
                  />
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-brand-amber hover:bg-brand-amber/90 text-black font-bold px-8 quantum-button"
                  >
                    Start Free Trial
                  </Button>
                </div>
                <p className="text-xs text-white/60">
                  By signing up, you agree to our Terms of Service and Privacy Policy
                </p>
              </form>
            ) : (
              <div className="text-center space-y-4 achievement-glow p-6 rounded-lg">
                <Icon name="CheckCircle" size={48} className="text-success mx-auto" />
                <h4 className="text-xl font-bold text-success">Welcome to CodingNinjas!</h4>
                <p className="text-white/80">
                  Check your email for your free trial access link.
                </p>
              </div>
            )}
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {benefits?.map((benefit, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover-lift"
              >
                <div className="w-12 h-12 bg-brand-cyan/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Icon name={benefit?.icon} size={24} className="text-brand-cyan" />
                </div>
                <h4 className="font-bold mb-2">{benefit?.title}</h4>
                <p className="text-sm text-white/70">{benefit?.description}</p>
              </div>
            ))}
          </div>

          {/* Social Proof */}
          <div className="space-y-6">
            <div className="flex flex-wrap justify-center items-center gap-8 text-white/60">
              <div className="flex items-center space-x-2">
                <Icon name="Star" size={20} className="text-brand-amber fill-current" />
                <span className="font-semibold">4.9/5 Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={20} />
                <span className="font-semibold">150,000+ Students</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Award" size={20} />
                <span className="font-semibold">94% Job Placement</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={20} />
                <span className="font-semibold">Money-Back Guarantee</span>
              </div>
            </div>

            {/* Testimonial Quotes */}
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {testimonialQuotes?.map((testimonial, index) => (
                <div key={index} className="text-center">
                  <p className="text-sm italic text-white/80 mb-2">
                    "{testimonial?.quote}"
                  </p>
                  <p className="text-xs text-brand-cyan font-medium">
                    {testimonial?.author}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Alternative CTA */}
          <div className="mt-12 pt-8 border-t border-white/10">
            <p className="text-white/60 mb-4">
              Not ready to start? No problem.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10"
                iconName="Play"
                iconPosition="left"
              >
                Watch Demo Video
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10"
                iconName="Download"
                iconPosition="left"
              >
                Download Curriculum
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;