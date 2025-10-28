import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VideoLecturePanel = ({
  currentLesson,
  onLessonComplete,
  onNextLesson,
  onPreviousLesson,
  className = ''
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef(null);

  const mockLessons = [
  {
    id: 1,
    title: "Introduction to React Hooks",
    duration: "15:30",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnail: "https://images.unsplash.com/photo-1670057046254-3b5095eb4b66",
    thumbnailAlt: "Computer screen displaying React code with colorful syntax highlighting in modern IDE",
    instructor: "Sarah Chen",
    instructorAvatar: "https://images.unsplash.com/photo-1668049221607-1f2df20621cc",
    instructorAvatarAlt: "Professional headshot of Asian woman with shoulder-length black hair smiling at camera",
    description: "Learn the fundamentals of React Hooks including useState, useEffect, and custom hooks with practical examples.",
    keyPoints: [
    "Understanding useState hook",
    "Working with useEffect",
    "Creating custom hooks",
    "Best practices and patterns"]

  }];


  const lesson = currentLesson || mockLessons?.[0];

  const handleVideoEnd = () => {
    setIsPlaying(false);
    onLessonComplete?.(lesson?.id);
  };

  useEffect(() => {
    const video = videoRef?.current;
    if (!video) return;

    const updateTime = () => setCurrentTime(video?.currentTime);
    const updateDuration = () => setDuration(video?.duration);

    video?.addEventListener('timeupdate', updateTime);
    video?.addEventListener('loadedmetadata', updateDuration);
    video?.addEventListener('ended', handleVideoEnd);

    return () => {
      video?.removeEventListener('timeupdate', updateTime);
      video?.removeEventListener('loadedmetadata', updateDuration);
      video?.removeEventListener('ended', handleVideoEnd);
    };
  }, []);

  const handlePlayPause = () => {
    const video = videoRef?.current;
    if (video?.paused) {
      video?.play();
      setIsPlaying(true);
    } else {
      video?.pause();
      setIsPlaying(false);
    }
  };

  const handleSeek = (e) => {
    const video = videoRef?.current;
    const rect = e?.currentTarget?.getBoundingClientRect();
    const pos = (e?.clientX - rect?.left) / rect?.width;
    video.currentTime = pos * duration;
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e?.target?.value);
    setVolume(newVolume);
    videoRef.current.volume = newVolume;
  };

  const handleSpeedChange = (speed) => {
    setPlaybackSpeed(speed);
    videoRef.current.playbackRate = speed;
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds?.toString()?.padStart(2, '0')}`;
  };

  const toggleFullscreen = () => {
    const video = videoRef?.current;
    if (!document.fullscreenElement) {
      video?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden ${className}`}>
      {/* Video Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-foreground mb-1">
              {lesson?.title}
            </h2>
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 rounded-full overflow-hidden">
                  <img
                    src={lesson?.instructorAvatar}
                    alt={lesson?.instructorAvatarAlt}
                    className="w-full h-full object-cover" />

                </div>
                <span>{lesson?.instructor}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Clock" size={14} />
                <span>{lesson?.duration}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon">
              <Icon name="Bookmark" size={16} />
            </Button>
            <Button variant="ghost" size="icon">
              <Icon name="Share2" size={16} />
            </Button>
          </div>
        </div>
      </div>
      {/* Video Player */}
      <div className="relative bg-black group">
        <video
          ref={videoRef}
          className="w-full aspect-video"
          poster={lesson?.thumbnail}
          onClick={handlePlayPause}>

          <source src={lesson?.videoUrl} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Video Controls Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {/* Play/Pause Button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePlayPause}
              className="w-16 h-16 bg-black/50 hover:bg-black/70 text-white rounded-full">

              <Icon name={isPlaying ? "Pause" : "Play"} size={24} />
            </Button>
          </div>

          {/* Bottom Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            {/* Progress Bar */}
            <div
              className="w-full h-2 bg-white/20 rounded-full cursor-pointer mb-3"
              onClick={handleSeek}>

              <div
                className="h-full bg-brand-cyan rounded-full transition-all duration-200"
                style={{ width: `${currentTime / duration * 100}%` }} />

            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handlePlayPause}
                  className="text-white hover:bg-white/20">

                  <Icon name={isPlaying ? "Pause" : "Play"} size={16} />
                </Button>
                
                <div className="flex items-center space-x-2">
                  <Icon name="Volume2" size={16} className="text-white" />
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={volume}
                    onChange={handleVolumeChange}
                    className="w-16 h-1 bg-white/20 rounded-full" />

                </div>

                <span className="text-white text-sm">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                {/* Speed Control */}
                <select
                  value={playbackSpeed}
                  onChange={(e) => handleSpeedChange(parseFloat(e?.target?.value))}
                  className="bg-black/50 text-white text-sm rounded px-2 py-1 border-none">

                  <option value={0.5}>0.5x</option>
                  <option value={0.75}>0.75x</option>
                  <option value={1}>1x</option>
                  <option value={1.25}>1.25x</option>
                  <option value={1.5}>1.5x</option>
                  <option value={2}>2x</option>
                </select>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleFullscreen}
                  className="text-white hover:bg-white/20">

                  <Icon name={isFullscreen ? "Minimize" : "Maximize"} size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Lesson Navigation */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={onPreviousLesson}
            iconName="ChevronLeft"
            iconPosition="left">

            Previous
          </Button>
          
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-brand-cyan rounded-full pulse-node" />
            <span className="text-sm font-medium text-foreground">Lesson 1 of 12</span>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={onNextLesson}
            iconName="ChevronRight"
            iconPosition="right">

            Next
          </Button>
        </div>
      </div>
      {/* Lesson Description */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-foreground mb-2">About this lesson</h3>
        <p className="text-sm text-muted-foreground mb-4">
          {lesson?.description}
        </p>
        
        <h4 className="text-sm font-semibold text-foreground mb-2">Key Learning Points</h4>
        <ul className="space-y-1">
          {lesson?.keyPoints?.map((point, index) =>
          <li key={index} className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="CheckCircle" size={14} className="text-accent flex-shrink-0" />
              <span>{point}</span>
            </li>
          )}
        </ul>
      </div>
    </div>);

};

export default VideoLecturePanel;