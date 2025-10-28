import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CourseCard = ({ course, onEnroll, onPreview, onCompare, isComparing = false }) => {
  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Beginner': return 'bg-green-100 text-green-800 border-green-200';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Advanced': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDuration = (hours) => {
    if (hours < 1) return `${Math.round(hours * 60)} mins`;
    return `${hours}h`;
  };

  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden hover-lift transition-all duration-300 ${isComparing ? 'ring-2 ring-brand-cyan' : ''}`}>
      {/* Course Image */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={course?.image}
          alt={course?.imageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getDifficultyColor(course?.difficulty)}`}>
            {course?.difficulty}
          </span>
        </div>
        <div className="absolute top-3 right-3 flex space-x-2">
          {course?.isNew && (
            <span className="px-2 py-1 text-xs font-bold bg-brand-amber text-black rounded-full">
              NEW
            </span>
          )}
          {course?.isBestseller && (
            <span className="px-2 py-1 text-xs font-bold bg-brand-cyan text-black rounded-full">
              BESTSELLER
            </span>
          )}
        </div>
        <div className="absolute bottom-3 right-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onCompare(course?.id)}
            className="bg-black/50 hover:bg-black/70 text-white"
          >
            <Icon name={isComparing ? "Check" : "Plus"} size={16} />
          </Button>
        </div>
      </div>
      {/* Course Content */}
      <div className="p-6">
        {/* Category & Rating */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-brand-cyan font-medium">{course?.category}</span>
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={14} className="text-brand-amber fill-current" />
            <span className="text-sm font-medium">{course?.rating}</span>
            <span className="text-sm text-muted-foreground">({course?.reviews})</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2">
          {course?.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
          {course?.description}
        </p>

        {/* Instructor */}
        <div className="flex items-center space-x-2 mb-4">
          <Image
            src={course?.instructor?.avatar}
            alt={course?.instructor?.avatarAlt}
            className="w-6 h-6 rounded-full"
          />
          <span className="text-sm text-foreground font-medium">{course?.instructor?.name}</span>
          <div className="flex items-center space-x-1">
            <Icon name="Award" size={12} className="text-brand-amber" />
            <span className="text-xs text-muted-foreground">Expert</span>
          </div>
        </div>

        {/* Course Stats */}
        <div className="grid grid-cols-3 gap-4 mb-4 text-center">
          <div>
            <div className="text-sm font-semibold text-foreground">{formatDuration(course?.duration)}</div>
            <div className="text-xs text-muted-foreground">Duration</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-foreground">{course?.lessons}</div>
            <div className="text-xs text-muted-foreground">Lessons</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-foreground">{course?.students?.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">Students</div>
          </div>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1 mb-4">
          {course?.technologies?.slice(0, 3)?.map((tech, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full"
            >
              {tech}
            </span>
          ))}
          {course?.technologies?.length > 3 && (
            <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full">
              +{course?.technologies?.length - 3}
            </span>
          )}
        </div>

        {/* Price & Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            {course?.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${course?.originalPrice}
              </span>
            )}
            <span className="text-lg font-bold text-foreground">
              {course?.price === 0 ? 'Free' : `$${course?.price}`}
            </span>
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onPreview(course?.id)}
            >
              Preview
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={() => onEnroll(course?.id)}
              className="bg-brand-amber hover:bg-brand-amber/90 text-black font-semibold"
            >
              Enroll
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;