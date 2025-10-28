import React from 'react';

import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LearningPathCard = ({ path, onViewPath, onStartPath }) => {
  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Beginner': return 'text-green-600';
      case 'Intermediate': return 'text-yellow-600';
      case 'Advanced': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const formatDuration = (months) => {
    return months === 1 ? '1 month' : `${months} months`;
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden hover-lift transition-all duration-300">
      {/* Header */}
      <div className="relative h-40 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-cyan/20 via-brand-magenta/20 to-brand-amber/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <Icon name={path?.icon} size={48} className="text-brand-cyan mx-auto mb-2" />
            <h3 className="text-lg font-bold text-foreground">{path?.title}</h3>
          </div>
        </div>
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 text-xs font-medium rounded-full bg-white/90 ${getDifficultyColor(path?.difficulty)}`}>
            {path?.difficulty}
          </span>
        </div>
      </div>
      {/* Content */}
      <div className="p-6">
        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
          {path?.description}
        </p>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center">
            <div className="text-lg font-bold text-foreground">{path?.courses}</div>
            <div className="text-xs text-muted-foreground">Courses</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-foreground">{formatDuration(path?.duration)}</div>
            <div className="text-xs text-muted-foreground">Duration</div>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-foreground mb-2">Skills You'll Learn</h4>
          <div className="flex flex-wrap gap-1">
            {path?.skills?.slice(0, 4)?.map((skill, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs bg-brand-cyan/10 text-brand-cyan rounded-full"
              >
                {skill}
              </span>
            ))}
            {path?.skills?.length > 4 && (
              <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full">
                +{path?.skills?.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* Career Outcomes */}
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-foreground mb-2">Career Outcomes</h4>
          <div className="space-y-1">
            {path?.careers?.slice(0, 3)?.map((career, index) => (
              <div key={index} className="flex items-center space-x-2">
                <Icon name="Briefcase" size={12} className="text-brand-amber" />
                <span className="text-xs text-muted-foreground">{career}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-muted-foreground">Progress</span>
            <span className="text-xs text-brand-cyan font-medium">{path?.progress}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-brand-cyan to-brand-magenta h-2 rounded-full transition-all duration-500"
              style={{ width: `${path?.progress}%` }}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            fullWidth
            onClick={() => onViewPath(path?.id)}
          >
            View Details
          </Button>
          <Button
            variant="default"
            size="sm"
            fullWidth
            onClick={() => onStartPath(path?.id)}
            className="bg-brand-amber hover:bg-brand-amber/90 text-black font-semibold"
          >
            {path?.progress > 0 ? 'Continue' : 'Start Path'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LearningPathCard;