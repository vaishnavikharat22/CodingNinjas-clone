import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ 
  isCollapsed = false, 
  onToggleCollapse,
  className = '' 
}) => {
  const [activeItem, setActiveItem] = useState('/homepage');

  const navigationItems = [
    { 
      name: 'Dashboard', 
      path: '/homepage', 
      icon: 'LayoutDashboard',
      description: 'Overview & Progress'
    },
    { 
      name: 'Courses', 
      path: '/course-catalog', 
      icon: 'BookOpen',
      description: 'Browse Courses'
    },
    { 
      name: 'Practice', 
      path: '/interactive-learning-interface', 
      icon: 'Code',
      description: 'Coding Challenges'
    },
    { 
      name: 'Projects', 
      path: '/projects', 
      icon: 'FolderOpen',
      description: 'Build Portfolio'
    },
    { 
      name: 'Community', 
      path: '/community', 
      icon: 'Users',
      description: 'Connect & Learn'
    }
  ];

  const bottomItems = [
    { 
      name: 'Settings', 
      path: '/settings', 
      icon: 'Settings',
      description: 'Preferences'
    },
    { 
      name: 'Help', 
      path: '/help', 
      icon: 'HelpCircle',
      description: 'Support Center'
    }
  ];

  const handleItemClick = (path) => {
    setActiveItem(path);
  };

  return (
    <aside 
      className={`
        fixed left-0 top-16 bottom-0 z-40 
        ${isCollapsed ? 'w-16' : 'w-64'} 
        bg-card border-r border-border 
        transition-all duration-300 ease-in-out
        ${className}
      `}
    >
      <div className="flex flex-col h-full">
        {/* Collapse Toggle */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!isCollapsed && (
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
              Navigation
            </h2>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            className="hover:bg-muted"
          >
            <Icon 
              name={isCollapsed ? 'ChevronRight' : 'ChevronLeft'} 
              size={16}
            />
          </Button>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navigationItems?.map((item) => (
            <a
              key={item?.path}
              href={item?.path}
              onClick={() => handleItemClick(item?.path)}
              className={`
                flex items-center space-x-3 px-3 py-2 rounded-lg
                transition-all duration-200 hover-lift group
                ${activeItem === item?.path 
                  ? 'bg-primary text-primary-foreground shadow-brand' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }
                ${isCollapsed ? 'justify-center' : ''}
              `}
              title={isCollapsed ? item?.name : ''}
            >
              <Icon 
                name={item?.icon} 
                size={18}
                className={`
                  ${activeItem === item?.path ? 'text-primary-foreground' : ''}
                  ${isCollapsed ? '' : 'flex-shrink-0'}
                `}
              />
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">
                    {item?.name}
                  </div>
                  <div className="text-xs opacity-75 truncate">
                    {item?.description}
                  </div>
                </div>
              )}
              {!isCollapsed && activeItem === item?.path && (
                <div className="w-2 h-2 bg-brand-cyan rounded-full pulse-node" />
              )}
            </a>
          ))}
        </nav>

        {/* Progress Section */}
        {!isCollapsed && (
          <div className="p-4 border-t border-border">
            <div className="holographic-card p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Trophy" size={16} className="text-brand-amber" />
                <span className="text-sm font-medium">Progress</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Level 3 Warrior</span>
                  <span className="text-brand-cyan font-medium">75%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-brand-cyan to-accent h-2 rounded-full transition-all duration-500"
                    style={{ width: '75%' }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Navigation */}
        <div className="p-4 border-t border-border space-y-2">
          {bottomItems?.map((item) => (
            <a
              key={item?.path}
              href={item?.path}
              onClick={() => handleItemClick(item?.path)}
              className={`
                flex items-center space-x-3 px-3 py-2 rounded-lg
                transition-all duration-200 hover-lift
                ${activeItem === item?.path 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }
                ${isCollapsed ? 'justify-center' : ''}
              `}
              title={isCollapsed ? item?.name : ''}
            >
              <Icon 
                name={item?.icon} 
                size={18}
                className={isCollapsed ? '' : 'flex-shrink-0'}
              />
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">
                    {item?.name}
                  </div>
                  <div className="text-xs opacity-75 truncate">
                    {item?.description}
                  </div>
                </div>
              )}
            </a>
          ))}
        </div>

        {/* User Profile */}
        {!isCollapsed && (
          <div className="p-4 border-t border-border">
            <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-cyan to-brand-magenta rounded-full flex items-center justify-center">
                <Icon name="User" size={16} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">John Warrior</div>
                <div className="text-xs text-muted-foreground truncate">
                  Coding Ninja
                </div>
              </div>
              <Icon name="ChevronUp" size={16} className="text-muted-foreground" />
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;