import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CoursePreviewModal = ({ course, isOpen, onClose, onEnroll }) => {
  const [activeTab, setActiveTab] = useState('overview');

  if (!isOpen || !course) return null;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'Eye' },
    { id: 'curriculum', label: 'Curriculum', icon: 'BookOpen' },
    { id: 'instructor', label: 'Instructor', icon: 'User' },
    { id: 'reviews', label: 'Reviews', icon: 'Star' }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">What You'll Learn</h3>
              <ul className="space-y-2">
                {course?.learningOutcomes?.map((outcome, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Icon name="Check" size={16} className="text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Prerequisites</h3>
              <ul className="space-y-2">
                {course?.prerequisites?.map((prereq, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Icon name="ArrowRight" size={16} className="text-brand-cyan mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{prereq}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">Course Features</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={16} className="text-brand-amber" />
                  <span className="text-sm text-muted-foreground">
                    {course?.duration < 1 ? `${Math.round(course?.duration * 60)} minutes` : `${course?.duration} hours`}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={16} className="text-brand-cyan" />
                  <span className="text-sm text-muted-foreground">{course?.students?.toLocaleString()} students</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Award" size={16} className="text-brand-magenta" />
                  <span className="text-sm text-muted-foreground">Certificate included</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Smartphone" size={16} className="text-green-500" />
                  <span className="text-sm text-muted-foreground">Mobile friendly</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'curriculum':
        return (
          <div className="space-y-4">
            {course?.curriculum?.map((section, sectionIndex) => (
              <div key={sectionIndex} className="border border-border rounded-lg">
                <div className="flex items-center justify-between p-4 bg-muted/50">
                  <h4 className="font-semibold text-foreground">{section?.title}</h4>
                  <span className="text-sm text-muted-foreground">
                    {section?.lessons?.length} lessons • {section?.duration}
                  </span>
                </div>
                <div className="divide-y divide-border">
                  {section?.lessons?.map((lesson, lessonIndex) => (
                    <div key={lessonIndex} className="flex items-center justify-between p-4">
                      <div className="flex items-center space-x-3">
                        <Icon 
                          name={lesson?.type === 'video' ? 'Play' : lesson?.type === 'quiz' ? 'HelpCircle' : 'FileText'} 
                          size={16} 
                          className="text-brand-cyan" 
                        />
                        <span className="text-sm text-foreground">{lesson?.title}</span>
                        {lesson?.preview && (
                          <span className="px-2 py-1 text-xs bg-brand-amber/20 text-brand-amber rounded-full">
                            Preview
                          </span>
                        )}
                      </div>
                      <span className="text-sm text-muted-foreground">{lesson?.duration}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case 'instructor':
        return (
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <Image
                src={course?.instructor?.avatar}
                alt={course?.instructor?.avatarAlt}
                className="w-20 h-20 rounded-full"
              />
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-foreground">{course?.instructor?.name}</h3>
                <p className="text-sm text-brand-cyan mb-2">{course?.instructor?.title}</p>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={14} className="text-brand-amber" />
                    <span>{course?.instructor?.rating} rating</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Users" size={14} />
                    <span>{course?.instructor?.students?.toLocaleString()} students</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="BookOpen" size={14} />
                    <span>{course?.instructor?.courses} courses</span>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {course?.instructor?.bio}
            </p>
          </div>
        );

      case 'reviews':
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">{course?.rating}</div>
                <div className="flex items-center justify-center space-x-1 mb-1">
                  {[...Array(5)]?.map((_, i) => (
                    <Icon
                      key={i}
                      name="Star"
                      size={16}
                      className={i < Math.floor(course?.rating) ? "text-brand-amber fill-current" : "text-gray-300"}
                    />
                  ))}
                </div>
                <div className="text-sm text-muted-foreground">{course?.reviews} reviews</div>
              </div>
              <div className="flex-1 space-y-2">
                {[5, 4, 3, 2, 1]?.map((stars) => (
                  <div key={stars} className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground w-8">{stars}★</span>
                    <div className="flex-1 bg-muted rounded-full h-2">
                      <div 
                        className="bg-brand-amber h-2 rounded-full"
                        style={{ width: `${Math.random() * 80 + 10}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              {course?.sampleReviews?.map((review, index) => (
                <div key={index} className="border border-border rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Image
                      src={review?.avatar}
                      alt={review?.avatarAlt}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-medium text-foreground">{review?.name}</span>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)]?.map((_, i) => (
                            <Icon
                              key={i}
                              name="Star"
                              size={12}
                              className={i < review?.rating ? "text-brand-amber fill-current" : "text-gray-300"}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-muted-foreground">{review?.date}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{review?.comment}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <Image
              src={course?.image}
              alt={course?.imageAlt}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div>
              <h2 className="text-xl font-bold text-foreground line-clamp-1">{course?.title}</h2>
              <p className="text-sm text-muted-foreground">by {course?.instructor?.name}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        {/* Tabs */}
        <div className="border-b border-border">
          <nav className="flex space-x-8 px-6">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${
                  activeTab === tab?.id
                    ? 'border-brand-cyan text-brand-cyan' :'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span className="text-sm font-medium">{tab?.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-96">
          {renderTabContent()}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-border bg-muted/50">
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold text-foreground">
              {course?.price === 0 ? 'Free' : `$${course?.price}`}
            </div>
            {course?.originalPrice && (
              <div className="text-lg text-muted-foreground line-through">
                ${course?.originalPrice}
              </div>
            )}
          </div>
          <div className="flex space-x-3">
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
            <Button
              variant="default"
              onClick={() => onEnroll(course?.id)}
              className="bg-brand-amber hover:bg-brand-amber/90 text-black font-semibold"
            >
              Enroll Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursePreviewModal;