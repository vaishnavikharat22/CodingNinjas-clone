import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import VideoLecturePanel from './components/VideoLecturePanel';
import CodeEditor from './components/CodeEditor';
import CollaborationChat from './components/CollaborationChat';
import ProgressTracker from './components/ProgressTracker';
import TestingPanel from './components/TestingPanel';
import NotesBookmarks from './components/NotesBookmarks';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const InteractiveLearningInterface = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentLayout, setCurrentLayout] = useState('split'); // split, video-focus, code-focus
  const [currentLesson, setCurrentLesson] = useState(1);
  const [code, setCode] = useState('');
  const [activePanel, setActivePanel] = useState('chat'); // chat, progress, testing, notes
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const mockCurrentUser = {
    id: 1,
    name: "John Warrior",
    email: "john@codingninjas.com",
    avatar: "https://images.unsplash.com/photo-1677184460450-c03fba22ee97",
    avatarAlt: "Professional headshot of young man with brown hair and friendly smile in casual shirt",
    level: 3,
    skillPoints: 350,
    streak: 2
  };

  useEffect(() => {
    setCurrentUser(mockCurrentUser);

    // Handle keyboard shortcuts
    const handleKeyPress = (e) => {
      if (e?.ctrlKey || e?.metaKey) {
        switch (e?.key) {
          case 'r':
            e?.preventDefault();
            // Run code
            break;
          case 'n':
            e?.preventDefault();
            setActivePanel('notes');
            break;
          case 'b':
            e?.preventDefault();
            // Add bookmark
            break;
          case 'Enter':
            e?.preventDefault();
            if (e?.shiftKey) {
              // Toggle fullscreen
              setIsFullscreen(!isFullscreen);
            }
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [isFullscreen]);

  const handleLayoutChange = (layout) => {
    setCurrentLayout(layout);
  };

  const handleLessonComplete = (lessonId) => {
    console.log('Lesson completed:', lessonId);
    // Handle lesson completion logic
  };

  const handleNextLesson = () => {
    setCurrentLesson((prev) => prev + 1);
  };

  const handlePreviousLesson = () => {
    setCurrentLesson((prev) => Math.max(1, prev - 1));
  };

  const handleCodeChange = (newCode) => {
    setCode(newCode);
  };

  const handleRunCode = (codeToRun) => {
    console.log('Running code:', codeToRun);
    // Handle code execution
  };

  const handleSendMessage = (message) => {
    console.log('Message sent:', message);
    // Handle chat message
  };

  const handleLessonSelect = (lesson) => {
    setCurrentLesson(lesson?.id);
  };

  const handleTestComplete = (results) => {
    console.log('Test results:', results);
    // Handle test completion
  };

  const handleAddNote = (note) => {
    console.log('Note added:', note);
    // Handle note addition
  };

  const handleAddBookmark = (bookmark) => {
    console.log('Bookmark added:', bookmark);
    // Handle bookmark addition
  };

  const layoutOptions = [
  { id: 'split', name: 'Split View', icon: 'Columns' },
  { id: 'video-focus', name: 'Video Focus', icon: 'Play' },
  { id: 'code-focus', name: 'Code Focus', icon: 'Code' }];


  const panelOptions = [
  { id: 'chat', name: 'Chat', icon: 'MessageCircle' },
  { id: 'progress', name: 'Progress', icon: 'Target' },
  { id: 'testing', name: 'Testing', icon: 'TestTube' },
  { id: 'notes', name: 'Notes', icon: 'FileText' }];


  const getLayoutClasses = () => {
    switch (currentLayout) {
      case 'video-focus':
        return 'grid-cols-1 lg:grid-cols-3';
      case 'code-focus':
        return 'grid-cols-1 lg:grid-cols-3';
      default:
        return 'grid-cols-1 lg:grid-cols-2';
    }
  };

  const getVideoColSpan = () => {
    switch (currentLayout) {
      case 'video-focus':
        return 'lg:col-span-2';
      case 'code-focus':
        return 'lg:col-span-1';
      default:
        return 'lg:col-span-1';
    }
  };

  const getCodeColSpan = () => {
    switch (currentLayout) {
      case 'video-focus':
        return 'lg:col-span-1';
      case 'code-focus':
        return 'lg:col-span-2';
      default:
        return 'lg:col-span-1';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar
          isCollapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)} />

        
        <main className={`
          flex-1 transition-all duration-300 pt-16
          ${sidebarCollapsed ? 'ml-16' : 'ml-64'}
        `}>
          {/* Learning Interface Header */}
          <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-16 z-30">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Icon name="Code" size={20} className="text-brand-cyan" />
                  <h1 className="text-lg font-semibold text-foreground">
                    Interactive Learning Lab
                  </h1>
                </div>
                
                <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
                  <Icon name="BookOpen" size={14} />
                  <span>React Hooks Mastery</span>
                  <Icon name="ChevronRight" size={14} />
                  <span>Lesson {currentLesson}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {/* Layout Controls */}
                <div className="hidden lg:flex items-center space-x-1 bg-muted rounded-lg p-1">
                  {layoutOptions?.map((option) =>
                  <button
                    key={option?.id}
                    onClick={() => handleLayoutChange(option?.id)}
                    className={`
                        flex items-center space-x-1 px-2 py-1 rounded text-xs font-medium transition-colors
                        ${currentLayout === option?.id ?
                    'bg-primary text-primary-foreground' :
                    'text-muted-foreground hover:text-foreground'}
                      `
                    }
                    title={option?.name}>

                      <Icon name={option?.icon} size={12} />
                      <span className="hidden xl:inline">{option?.name}</span>
                    </button>
                  )}
                </div>

                {/* Fullscreen Toggle */}
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="w-8 h-8">

                  <Icon name={isFullscreen ? "Minimize" : "Maximize"} size={16} />
                </Button>

                {/* Settings */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-8 h-8">

                  <Icon name="Settings" size={16} />
                </Button>
              </div>
            </div>
          </div>

          {/* Main Learning Interface */}
          <div className={`
            ${isFullscreen ? 'fixed inset-0 z-50 bg-background pt-16' : ''}
          `}>
            <div className="h-screen flex flex-col">
              {/* Primary Content Area */}
              <div className="flex-1 p-4">
                <div className={`grid gap-4 h-full ${getLayoutClasses()}`}>
                  {/* Video Lecture Panel */}
                  <div className={`${getVideoColSpan()}`}>
                    <VideoLecturePanel
                      currentLesson={currentLesson}
                      onLessonComplete={handleLessonComplete}
                      onNextLesson={handleNextLesson}
                      onPreviousLesson={handlePreviousLesson}
                      className="h-full" />

                  </div>

                  {/* Code Editor Panel */}
                  <div className={`${getCodeColSpan()}`}>
                    <CodeEditor
                      initialCode={code}
                      onCodeChange={handleCodeChange}
                      onRunCode={handleRunCode}
                      className="h-full" />

                  </div>
                </div>
              </div>

              {/* Bottom Panel */}
              <div className="border-t border-border bg-card/50 backdrop-blur-sm">
                {/* Panel Tabs */}
                <div className="flex items-center justify-between p-2 border-b border-border">
                  <div className="flex items-center space-x-1">
                    {panelOptions?.map((option) =>
                    <button
                      key={option?.id}
                      onClick={() => setActivePanel(option?.id)}
                      className={`
                          flex items-center space-x-2 px-3 py-2 rounded-md text-xs font-medium transition-colors
                          ${activePanel === option?.id ?
                      'bg-primary text-primary-foreground' :
                      'text-muted-foreground hover:text-foreground hover:bg-muted'}
                        `
                      }>

                        <Icon name={option?.icon} size={14} />
                        <span>{option?.name}</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className="hidden md:flex items-center space-x-4 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-accent rounded-full pulse-node" />
                        <span>4 online</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="Zap" size={12} />
                        <span>Tests passing</span>
                      </div>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-6 h-6">

                      <Icon name="MoreHorizontal" size={14} />
                    </Button>
                  </div>
                </div>

                {/* Panel Content */}
                <div className="h-80">
                  {activePanel === 'chat' &&
                  <CollaborationChat
                    currentUser={currentUser}
                    onSendMessage={handleSendMessage}
                    className="h-full" />

                  }
                  
                  {activePanel === 'progress' &&
                  <ProgressTracker
                    currentLesson={currentLesson}
                    totalLessons={6}
                    onLessonSelect={handleLessonSelect}
                    className="h-full" />

                  }
                  
                  {activePanel === 'testing' &&
                  <TestingPanel
                    code={code}
                    onTestComplete={handleTestComplete}
                    className="h-full" />

                  }
                  
                  {activePanel === 'notes' &&
                  <NotesBookmarks
                    currentTimestamp="05:30"
                    onAddNote={handleAddNote}
                    onAddBookmark={handleAddBookmark}
                    className="h-full" />

                  }
                </div>
              </div>
            </div>
          </div>

          {/* Floating Action Button for Mobile */}
          <div className="fixed bottom-6 right-6 lg:hidden z-40">
            <Button
              variant="default"
              size="icon"
              className="w-12 h-12 rounded-full bg-brand-cyan hover:bg-brand-cyan/90 shadow-lg">

              <Icon name="Play" size={20} />
            </Button>
          </div>

          {/* Keyboard Shortcuts Help */}
          <div className="fixed bottom-4 left-4 hidden lg:block">
            <div className="bg-card border border-border rounded-lg p-3 text-xs text-muted-foreground">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Keyboard" size={12} />
                <span className="font-medium">Shortcuts</span>
              </div>
              <div className="space-y-1">
                <div>Ctrl+R: Run code</div>
                <div>Ctrl+N: Add note</div>
                <div>Ctrl+B: Bookmark</div>
                <div>Ctrl+Shift+Enter: Fullscreen</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>);

};

export default InteractiveLearningInterface;