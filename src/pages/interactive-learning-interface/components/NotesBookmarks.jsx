import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const NotesBookmarks = ({ 
  currentTimestamp,
  onAddNote,
  onAddBookmark,
  className = '' 
}) => {
  const [activeTab, setActiveTab] = useState('notes');
  const [notes, setNotes] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [newNote, setNewNote] = useState('');
  const [selectedNote, setSelectedNote] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const mockNotes = [
    {
      id: 1,
      content: "useState hook creates state variables in functional components. Always use the setter function to update state.",
      timestamp: "02:45",
      videoTime: 165,
      tags: ["hooks", "state"],
      createdAt: new Date(Date.now() - 3600000),
      color: "blue"
    },
    {
      id: 2,
      content: "Remember: State updates are asynchronous! Use functional updates when the new state depends on the previous state.",
      timestamp: "05:12",
      videoTime: 312,
      tags: ["state", "async"],
      createdAt: new Date(Date.now() - 1800000),
      color: "yellow",
      isImportant: true
    },
    {
      id: 3,
      content: `Key pattern for functional updates:
setCount(prevCount => prevCount + 1)

This ensures we always get the latest state value.`,
      timestamp: "07:33",
      videoTime: 453,
      tags: ["pattern", "best-practice"],
      createdAt: new Date(Date.now() - 900000),
      color: "green"
    }
  ];

  const mockBookmarks = [
    {
      id: 1,
      title: "useState Hook Introduction",
      timestamp: "01:30",
      videoTime: 90,
      description: "Basic explanation of useState hook and its syntax",
      createdAt: new Date(Date.now() - 7200000),
      category: "concept"
    },
    {
      id: 2,
      title: "Functional Update Pattern",
      timestamp: "05:45",
      videoTime: 345,
      description: "How to properly update state based on previous state",
      createdAt: new Date(Date.now() - 3600000),
      category: "pattern"
    },
    {
      id: 3,
      title: "Common useState Mistakes",
      timestamp: "09:15",
      videoTime: 555,
      description: "Pitfalls to avoid when using useState",
      createdAt: new Date(Date.now() - 1800000),
      category: "troubleshooting"
    },
    {
      id: 4,
      title: "Multiple State Variables",
      timestamp: "12:20",
      videoTime: 740,
      description: "Managing multiple pieces of state in a component",
      createdAt: new Date(Date.now() - 600000),
      category: "advanced"
    }
  ];

  useEffect(() => {
    setNotes(mockNotes);
    setBookmarks(mockBookmarks);
  }, []);

  const handleAddNote = () => {
    if (!newNote?.trim()) return;

    const note = {
      id: Date.now(),
      content: newNote,
      timestamp: currentTimestamp || "00:00",
      videoTime: 0,
      tags: extractTags(newNote),
      createdAt: new Date(),
      color: "blue"
    };

    setNotes(prev => [note, ...prev]);
    setNewNote('');
    onAddNote?.(note);
  };

  const handleAddBookmark = () => {
    const bookmark = {
      id: Date.now(),
      title: `Bookmark at ${currentTimestamp || "00:00"}`,
      timestamp: currentTimestamp || "00:00",
      videoTime: 0,
      description: "Important moment in the lesson",
      createdAt: new Date(),
      category: "concept"
    };

    setBookmarks(prev => [bookmark, ...prev]);
    onAddBookmark?.(bookmark);
  };

  const extractTags = (content) => {
    const words = content?.toLowerCase()?.split(' ');
    const commonTags = ['react', 'hooks', 'state', 'usestate', 'component', 'function', 'async', 'update'];
    return words?.filter(word => commonTags?.includes(word?.replace(/[^a-z]/g, '')));
  };

  const deleteNote = (noteId) => {
    setNotes(prev => prev?.filter(note => note?.id !== noteId));
  };

  const deleteBookmark = (bookmarkId) => {
    setBookmarks(prev => prev?.filter(bookmark => bookmark?.id !== bookmarkId));
  };

  const toggleNoteImportant = (noteId) => {
    setNotes(prev => prev?.map(note => 
      note?.id === noteId ? { ...note, isImportant: !note?.isImportant } : note
    ));
  };

  const getColorClass = (color) => {
    switch (color) {
      case 'yellow': return 'bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-800';
      case 'green': return 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800';
      case 'red': return 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800';
      case 'purple': return 'bg-purple-50 border-purple-200 dark:bg-purple-900/20 dark:border-purple-800';
      default: return 'bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'concept': return 'Lightbulb';
      case 'pattern': return 'Code';
      case 'troubleshooting': return 'AlertTriangle';
      case 'advanced': return 'Star';
      default: return 'Bookmark';
    }
  };

  const filteredNotes = notes?.filter(note =>
    note?.content?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    note?.tags?.some(tag => tag?.includes(searchQuery?.toLowerCase()))
  );

  const filteredBookmarks = bookmarks?.filter(bookmark =>
    bookmark?.title?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
    bookmark?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase())
  );

  const formatTime = (timestamp) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    })?.format(timestamp);
  };

  return (
    <div className={`bg-card border border-border rounded-lg overflow-hidden ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="FileText" size={16} className="text-brand-cyan" />
            <span className="text-sm font-medium text-foreground">Notes & Bookmarks</span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleAddBookmark}
              className="w-8 h-8"
            >
              <Icon name="Bookmark" size={14} />
            </Button>
            
            <Button
              variant="default"
              size="sm"
              onClick={handleAddNote}
              iconName="Plus"
              iconPosition="left"
              className="bg-accent hover:bg-accent/90"
            >
              Add Note
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-4">
          <button
            onClick={() => setActiveTab('notes')}
            className={`
              flex items-center space-x-2 px-3 py-2 rounded-md text-xs font-medium transition-colors
              ${activeTab === 'notes' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground hover:bg-muted'
              }
            `}
          >
            <Icon name="FileText" size={12} />
            <span>Notes ({notes?.length})</span>
          </button>
          
          <button
            onClick={() => setActiveTab('bookmarks')}
            className={`
              flex items-center space-x-2 px-3 py-2 rounded-md text-xs font-medium transition-colors
              ${activeTab === 'bookmarks' ?'bg-primary text-primary-foreground' :'text-muted-foreground hover:text-foreground hover:bg-muted'
              }
            `}
          >
            <Icon name="Bookmark" size={12} />
            <span>Bookmarks ({bookmarks?.length})</span>
          </button>
        </div>

        {/* Search */}
        <Input
          type="search"
          placeholder={`Search ${activeTab}...`}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e?.target?.value)}
          className="text-sm"
        />
      </div>
      {/* Add Note Form */}
      {activeTab === 'notes' && (
        <div className="p-4 border-b border-border bg-muted/10">
          <div className="space-y-3">
            <textarea
              value={newNote}
              onChange={(e) => setNewNote(e?.target?.value)}
              placeholder="Add a note about this moment in the lesson..."
              className="w-full p-3 text-sm border border-border rounded-lg bg-background resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              rows={3}
            />
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <Icon name="Clock" size={12} />
                <span>At {currentTimestamp || "00:00"}</span>
              </div>
              
              <Button
                variant="default"
                size="sm"
                onClick={handleAddNote}
                disabled={!newNote?.trim()}
                iconName="Plus"
                iconPosition="left"
                className="bg-accent hover:bg-accent/90"
              >
                Add Note
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Content */}
      <div className="max-h-96 overflow-y-auto">
        {activeTab === 'notes' ? (
          <div className="p-4 space-y-3">
            {filteredNotes?.length > 0 ? (
              filteredNotes?.map(note => (
                <div
                  key={note?.id}
                  className={`
                    p-3 rounded-lg border transition-all duration-200 hover-lift
                    ${getColorClass(note?.color)}
                    ${note?.isImportant ? 'ring-2 ring-brand-amber' : ''}
                  `}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {/* Jump to video timestamp */}}
                        className="flex items-center space-x-1 text-xs text-brand-cyan hover:text-brand-cyan/80 transition-colors"
                      >
                        <Icon name="Play" size={12} />
                        <span>{note?.timestamp}</span>
                      </button>
                      
                      {note?.isImportant && (
                        <Icon name="Star" size={12} className="text-brand-amber" />
                      )}
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleNoteImportant(note?.id)}
                        className="w-6 h-6"
                      >
                        <Icon 
                          name={note?.isImportant ? "Star" : "StarOff"} 
                          size={12} 
                          className={note?.isImportant ? "text-brand-amber" : "text-muted-foreground"}
                        />
                      </Button>
                      
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteNote(note?.id)}
                        className="w-6 h-6 text-red-500 hover:text-red-600"
                      >
                        <Icon name="Trash2" size={12} />
                      </Button>
                    </div>
                  </div>
                  
                  <p className="text-sm text-foreground whitespace-pre-wrap mb-2">
                    {note?.content}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                      {note?.tags?.map(tag => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                    
                    <span className="text-xs text-muted-foreground">
                      {formatTime(note?.createdAt)}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Icon name="FileText" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-sm font-medium text-foreground mb-2">
                  {searchQuery ? 'No notes found' : 'No notes yet'}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {searchQuery 
                    ? 'Try adjusting your search terms' :'Add notes to remember important concepts and insights'
                  }
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {filteredBookmarks?.length > 0 ? (
              filteredBookmarks?.map(bookmark => (
                <div
                  key={bookmark?.id}
                  className="p-3 rounded-lg border border-border bg-muted/20 hover:bg-muted/40 transition-all duration-200 hover-lift cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Icon 
                        name={getCategoryIcon(bookmark?.category)} 
                        size={14} 
                        className="text-brand-cyan flex-shrink-0" 
                      />
                      <h4 className="text-sm font-medium text-foreground">
                        {bookmark?.title}
                      </h4>
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteBookmark(bookmark?.id)}
                      className="w-6 h-6 text-red-500 hover:text-red-600"
                    >
                      <Icon name="Trash2" size={12} />
                    </Button>
                  </div>
                  
                  <p className="text-xs text-muted-foreground mb-2">
                    {bookmark?.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => {/* Jump to video timestamp */}}
                      className="flex items-center space-x-1 text-xs text-brand-cyan hover:text-brand-cyan/80 transition-colors"
                    >
                      <Icon name="Play" size={12} />
                      <span>{bookmark?.timestamp}</span>
                    </button>
                    
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">
                        {bookmark?.category}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {formatTime(bookmark?.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <Icon name="Bookmark" size={48} className="text-muted-foreground mx-auto mb-4" />
                <h3 className="text-sm font-medium text-foreground mb-2">
                  {searchQuery ? 'No bookmarks found' : 'No bookmarks yet'}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {searchQuery 
                    ? 'Try adjusting your search terms' :'Bookmark important moments to easily find them later'
                  }
                </p>
              </div>
            )}
          </div>
        )}
      </div>
      {/* Quick Actions */}
      <div className="border-t border-border p-3 bg-muted/10">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center space-x-4">
            <span>Ctrl+N: New note</span>
            <span>Ctrl+B: Bookmark</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Keyboard" size={12} />
            <span>Shortcuts</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesBookmarks;