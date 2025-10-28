import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ className = '' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigationItems = [
    { name: 'Courses', path: '/course-catalog', icon: 'BookOpen' },
    { name: 'Practice', path: '/interactive-learning-interface', icon: 'Code' },
    { name: 'Community', path: '/community', icon: 'Users' },
    { name: 'Career', path: '/career', icon: 'Briefcase' }
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border ${className}`}>
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="relative">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-primary"
            >
              <path
                d="M8 8L24 24M24 8L8 24"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="animate-pulse-glow"
              />
              <circle
                cx="16"
                cy="16"
                r="12"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                className="pulse-node"
              />
            </svg>
          </div>
          <span className="text-xl font-bold text-foreground">
            Coding<span className="text-brand-cyan">Ninjas</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navigationItems?.map((item) => (
            <a
              key={item?.name}
              href={item?.path}
              className="flex items-center space-x-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 hover-lift"
            >
              <Icon name={item?.icon} size={16} />
              <span>{item?.name}</span>
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <Button variant="ghost" size="sm">
            Sign In
          </Button>
          <Button 
            variant="default" 
            size="sm"
            className="bg-brand-amber hover:bg-brand-amber/90 text-black font-semibold cta-pulse"
          >
            Start Free Trial
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
          aria-label="Toggle mobile menu"
        >
          <Icon 
            name={isMobileMenuOpen ? 'X' : 'Menu'} 
            size={24} 
            className="text-foreground"
          />
        </button>
      </div>
      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-sm">
          <nav className="px-4 py-4 space-y-4">
            {navigationItems?.map((item) => (
              <a
                key={item?.name}
                href={item?.path}
                className="flex items-center space-x-3 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Icon name={item?.icon} size={18} />
                <span>{item?.name}</span>
              </a>
            ))}
            <div className="pt-4 border-t border-border space-y-3">
              <Button 
                variant="ghost" 
                size="sm" 
                fullWidth
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sign In
              </Button>
              <Button 
                variant="default" 
                size="sm" 
                fullWidth
                className="bg-brand-amber hover:bg-brand-amber/90 text-black font-semibold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Start Free Trial
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;