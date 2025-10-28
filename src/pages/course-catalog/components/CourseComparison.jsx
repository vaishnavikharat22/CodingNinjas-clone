import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CourseComparison = ({ courses, onRemoveCourse, onClearAll, onEnroll }) => {
  if (courses?.length === 0) return null;

  const comparisonFeatures = [
    { key: 'price', label: 'Price', type: 'price' },
    { key: 'duration', label: 'Duration', type: 'duration' },
    { key: 'difficulty', label: 'Difficulty', type: 'text' },
    { key: 'lessons', label: 'Lessons', type: 'number' },
    { key: 'rating', label: 'Rating', type: 'rating' },
    { key: 'students', label: 'Students', type: 'number' },
    { key: 'certificate', label: 'Certificate', type: 'boolean' },
    { key: 'lifetime', label: 'Lifetime Access', type: 'boolean' },
    { key: 'projects', label: 'Projects', type: 'number' }
  ];

  const formatValue = (course, feature) => {
    const value = course?.[feature?.key];
    
    switch (feature?.type) {
      case 'price':
        return value === 0 ? 'Free' : `$${value}`;
      case 'duration':
        return value < 1 ? `${Math.round(value * 60)} mins` : `${value}h`;
      case 'rating':
        return (
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={14} className="text-brand-amber fill-current" />
            <span>{value}</span>
          </div>
        );
      case 'number':
        return typeof value === 'number' ? value?.toLocaleString() : value;
      case 'boolean':
        return (
          <Icon 
            name={value ? "Check" : "X"} 
            size={16} 
            className={value ? "text-green-500" : "text-red-500"} 
          />
        );
      default:
        return value;
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-muted/50">
        <div className="flex items-center space-x-2">
          <Icon name="GitCompare" size={20} className="text-brand-cyan" />
          <h3 className="text-lg font-semibold text-foreground">
            Compare Courses ({courses?.length})
          </h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClearAll}
          className="text-muted-foreground hover:text-foreground"
        >
          Clear All
        </Button>
      </div>
      {/* Comparison Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          {/* Course Headers */}
          <thead>
            <tr className="border-b border-border">
              <th className="text-left p-4 w-32 bg-muted/30">
                <span className="text-sm font-medium text-muted-foreground">Features</span>
              </th>
              {courses?.map((course) => (
                <th key={course?.id} className="text-left p-4 min-w-64">
                  <div className="space-y-3">
                    {/* Course Image */}
                    <div className="relative">
                      <Image
                        src={course?.image}
                        alt={course?.imageAlt}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onRemoveCourse(course?.id)}
                        className="absolute top-2 right-2 bg-black/50 hover:bg-black/70 text-white"
                      >
                        <Icon name="X" size={14} />
                      </Button>
                    </div>
                    
                    {/* Course Title */}
                    <div>
                      <h4 className="font-semibold text-foreground text-sm line-clamp-2">
                        {course?.title}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        by {course?.instructor?.name}
                      </p>
                    </div>

                    {/* Enroll Button */}
                    <Button
                      variant="default"
                      size="sm"
                      fullWidth
                      onClick={() => onEnroll(course?.id)}
                      className="bg-brand-amber hover:bg-brand-amber/90 text-black font-semibold"
                    >
                      Enroll Now
                    </Button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Feature Comparison */}
          <tbody>
            {comparisonFeatures?.map((feature, index) => (
              <tr 
                key={feature?.key} 
                className={`border-b border-border ${index % 2 === 0 ? 'bg-muted/20' : ''}`}
              >
                <td className="p-4 bg-muted/30">
                  <span className="text-sm font-medium text-foreground">
                    {feature?.label}
                  </span>
                </td>
                {courses?.map((course) => (
                  <td key={course?.id} className="p-4">
                    <div className="text-sm text-foreground">
                      {formatValue(course, feature)}
                    </div>
                  </td>
                ))}
              </tr>
            ))}

            {/* Technologies Row */}
            <tr className="border-b border-border">
              <td className="p-4 bg-muted/30">
                <span className="text-sm font-medium text-foreground">Technologies</span>
              </td>
              {courses?.map((course) => (
                <td key={course?.id} className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {course?.technologies?.slice(0, 4)?.map((tech, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                    {course?.technologies?.length > 4 && (
                      <span className="px-2 py-1 text-xs bg-muted text-muted-foreground rounded-full">
                        +{course?.technologies?.length - 4}
                      </span>
                    )}
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CourseComparison;