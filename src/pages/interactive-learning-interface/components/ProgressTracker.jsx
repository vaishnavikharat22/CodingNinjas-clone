import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProgressTracker = ({ 
  currentLesson,
  totalLessons,
  onLessonSelect,
  className = '' 
}) => {
  const [progress, setProgress] = useState({});
  const [achievements, setAchievements] = useState([]);
  const [skillPoints, setSkillPoints] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);

  const mockLessons = [
    {
      id: 1,
      title: "Introduction to React Hooks",
      duration: "15:30",
      completed: true,
      score: 95,
      type: "video",
      difficulty: "beginner"
    },
    {
      id: 2,
      title: "useState Hook Deep Dive",
      duration: "12:45",
      completed: true,
      score: 88,
      type: "interactive",
      difficulty: "beginner"
    },
    {
      id: 3,
      title: "useEffect and Side Effects",
      duration: "18:20",
      completed: false,
      inProgress: true,
      progress: 65,
      type: "video",
      difficulty: "intermediate"
    },
    {
      id: 4,
      title: "Custom Hooks Creation",
      duration: "22:15",
      completed: false,
      locked: false,
      type: "project",
      difficulty: "intermediate"
    },
    {
      id: 5,
      title: "Advanced Hook Patterns",
      duration: "25:30",
      completed: false,
      locked: true,
      type: "video",
      difficulty: "advanced"
    },
    {
      id: 6,
      title: "Performance Optimization",
      duration: "20:10",
      completed: false,
      locked: true,
      type: "interactive",
      difficulty: "advanced"
    }
  ];

  const mockAchievements = [
    {
      id: 1,
      title: "First Steps",
      description: "Complete your first lesson",
      icon: "Trophy",
      earned: true,
      earnedAt: new Date(Date.now() - 86400000),
      points: 50,
      rarity: "common"
    },
    {
      id: 2,
      title: "Code Warrior",
      description: "Write your first React component",
      icon: "Sword",
      earned: true,
      earnedAt: new Date(Date.now() - 43200000),
      points: 100,
      rarity: "uncommon"
    },
    {
      id: 3,
      title: "Streak Master",
      description: "Complete lessons for 3 days in a row",
      icon: "Flame",
      earned: false,
      progress: 2,
      target: 3,
      points: 200,
      rarity: "rare"
    },
    {
      id: 4,
      title: "Hook Expert",
      description: "Master all React Hooks",
      icon: "Star",
      earned: false,
      progress: 2,
      target: 6,
      points: 500,
      rarity: "legendary"
    }
  ];

  useEffect(() => {
    setAchievements(mockAchievements);
    setSkillPoints(350);
    setCurrentStreak(2);
    
    // Calculate overall progress
    const completedLessons = mockLessons?.filter(lesson => lesson?.completed)?.length;
    const overallProgress = (completedLessons / mockLessons?.length) * 100;
    setProgress({ overall: overallProgress, lessons: mockLessons });
  }, []);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'beginner': return 'text-accent';
      case 'intermediate': return 'text-brand-amber';
      case 'advanced': return 'text-red-500';
      default: return 'text-muted-foreground';
    }
  };

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'common': return 'text-gray-500';
      case 'uncommon': return 'text-accent';
      case 'rare': return 'text-brand-amber';
      case 'legendary': return 'text-brand-magenta';
      default: return 'text-muted-foreground';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video': return 'Play';
      case 'interactive': return 'Code';
      case 'project': return 'FolderOpen';
      default: return 'BookOpen';
    }
  };

  const completedLessons = progress?.lessons?.filter(lesson => lesson?.completed)?.length || 0;
  const totalLessonsCount = progress?.lessons?.length || 0;
  const overallProgress = totalLessonsCount > 0 ? (completedLessons / totalLessonsCount) * 100 : 0;

  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden ${className}`}>
      {/* Progress Header */}
      <div className="p-4 border-b border-border bg-gradient-to-r from-brand-cyan/10 to-brand-magenta/10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="Target" size={20} className="text-brand-cyan" />
            <h3 className="text-lg font-semibold text-foreground">Learning Progress</h3>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-brand-cyan">{Math.round(overallProgress)}%</div>
            <div className="text-xs text-muted-foreground">Complete</div>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="w-full bg-muted rounded-full h-3 mb-4">
          <div 
            className="bg-gradient-to-r from-brand-cyan to-accent h-3 rounded-full transition-all duration-500 achievement-glow"
            style={{ width: `${overallProgress}%` }}
          />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-foreground">{skillPoints}</div>
            <div className="text-xs text-muted-foreground">Skill Points</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-foreground">{currentStreak}</div>
            <div className="text-xs text-muted-foreground">Day Streak</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-foreground">{completedLessons}/{totalLessonsCount}</div>
            <div className="text-xs text-muted-foreground">Lessons</div>
          </div>
        </div>
      </div>
      {/* Lessons List */}
      <div className="p-4">
        <h4 className="text-sm font-semibold text-foreground mb-3">Course Lessons</h4>
        <div className="space-y-2">
          {progress?.lessons?.map((lesson, index) => (
            <div
              key={lesson?.id}
              onClick={() => !lesson?.locked && onLessonSelect?.(lesson)}
              className={`
                flex items-center space-x-3 p-3 rounded-lg border transition-all duration-200
                ${lesson?.locked 
                  ? 'border-muted bg-muted/20 cursor-not-allowed opacity-50' :'border-border hover:border-primary cursor-pointer hover-lift'
                }
                ${currentLesson === lesson?.id ? 'border-primary bg-primary/5' : ''}
              `}
            >
              {/* Lesson Number & Status */}
              <div className="flex-shrink-0">
                {lesson?.completed ? (
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <Icon name="Check" size={16} className="text-white" />
                  </div>
                ) : lesson?.inProgress ? (
                  <div className="w-8 h-8 bg-brand-amber rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-white">{index + 1}</span>
                  </div>
                ) : lesson?.locked ? (
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                    <Icon name="Lock" size={16} className="text-muted-foreground" />
                  </div>
                ) : (
                  <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-primary-foreground">{index + 1}</span>
                  </div>
                )}
              </div>

              {/* Lesson Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h5 className="text-sm font-medium text-foreground truncate">
                    {lesson?.title}
                  </h5>
                  <Icon 
                    name={getTypeIcon(lesson?.type)} 
                    size={12} 
                    className="text-muted-foreground flex-shrink-0" 
                  />
                </div>
                
                <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                  <span>{lesson?.duration}</span>
                  <span className={`font-medium ${getDifficultyColor(lesson?.difficulty)}`}>
                    {lesson?.difficulty}
                  </span>
                  {lesson?.completed && lesson?.score && (
                    <span className="text-accent font-medium">
                      Score: {lesson?.score}%
                    </span>
                  )}
                </div>

                {/* Progress Bar for In-Progress Lessons */}
                {lesson?.inProgress && lesson?.progress && (
                  <div className="w-full bg-muted rounded-full h-1.5 mt-2">
                    <div 
                      className="bg-brand-amber h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${lesson?.progress}%` }}
                    />
                  </div>
                )}
              </div>

              {/* Action Button */}
              <div className="flex-shrink-0">
                {lesson?.completed ? (
                  <Button variant="ghost" size="icon" className="w-8 h-8">
                    <Icon name="RotateCcw" size={14} />
                  </Button>
                ) : lesson?.locked ? (
                  <Icon name="Lock" size={16} className="text-muted-foreground" />
                ) : (
                  <Button variant="ghost" size="icon" className="w-8 h-8">
                    <Icon name="Play" size={14} />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Achievements Section */}
      <div className="border-t border-border p-4">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-foreground">Achievements</h4>
          <Button variant="ghost" size="sm" className="text-xs">
            View All
          </Button>
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          {achievements?.slice(0, 4)?.map(achievement => (
            <div
              key={achievement?.id}
              className={`
                p-3 rounded-lg border transition-all duration-200
                ${achievement?.earned 
                  ? 'border-accent bg-accent/5 achievement-glow' :'border-border bg-muted/20'
                }
              `}
            >
              <div className="flex items-center space-x-2 mb-2">
                <Icon 
                  name={achievement?.icon} 
                  size={16} 
                  className={achievement?.earned ? 'text-accent' : 'text-muted-foreground'} 
                />
                <span className={`text-xs font-medium ${getRarityColor(achievement?.rarity)}`}>
                  {achievement?.rarity}
                </span>
              </div>
              
              <h5 className="text-sm font-medium text-foreground mb-1">
                {achievement?.title}
              </h5>
              
              <p className="text-xs text-muted-foreground mb-2">
                {achievement?.description}
              </p>

              {achievement?.earned ? (
                <div className="flex items-center justify-between">
                  <span className="text-xs text-accent font-medium">
                    +{achievement?.points} XP
                  </span>
                  <Icon name="Check" size={12} className="text-accent" />
                </div>
              ) : achievement?.progress !== undefined ? (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">
                      {achievement?.progress}/{achievement?.target}
                    </span>
                    <span className="text-muted-foreground">
                      {achievement?.points} XP
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-1">
                    <div 
                      className="bg-brand-amber h-1 rounded-full transition-all duration-300"
                      style={{ width: `${(achievement?.progress / achievement?.target) * 100}%` }}
                    />
                  </div>
                </div>
              ) : (
                <div className="text-xs text-muted-foreground">
                  {achievement?.points} XP
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;