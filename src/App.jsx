import React, { useState } from 'react';
import { Calendar as CalendarIcon, Upload, Check, X, Eye, Clock, ChevronLeft, ChevronRight, FileImage, FileVideo, FileText } from 'lucide-react';

const ContentCalendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [posts, setPosts] = useState([
    {
      id: 1,
      date: '2025-12-10',
      title: 'Holiday Sale Announcement',
      type: 'image',
      status: 'approved',
      file: 'sale_banner.jpg'
    },
    {
      id: 2,
      date: '2025-12-15',
      title: 'Product Demo Reel',
      type: 'video',
      status: 'draft',
      file: 'demo_v1.mp4'
    },
    {
      id: 3,
      date: '2025-12-25',
      title: 'Merry Christmas Post',
      type: 'image',
      status: 'ready',
      file: 'xmas_card.png'
    }
  ]);

  const [newPost, setNewPost] = useState({ title: '', type: 'image' });

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    return { days, firstDay };
  };

  const { days, firstDay } = getDaysInMonth(currentDate);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const handleAddPost = () => {
    if (!newPost.title || !selectedDate) return;
    
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate).padStart(2, '0')}`;
    
    setPosts([...posts, {
      id: Date.now(),
      date: dateStr,
      title: newPost.title,
      type: newPost.type,
      status: 'draft',
      file: 'placeholder.jpg'
    }]);
    setNewPost({ title: '', type: 'image' });
  };

  const updateStatus = (id, newStatus) => {
    setPosts(posts.map(p => p.id === id ? { ...p, status: newStatus } : p));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800 border-green-200';
      case 'published': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'ready': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video': return <FileVideo className="w-4 h-4" />;
      case 'text': return <FileText className="w-4 h-4" />;
      default: return <FileImage className="w-4 h-4" />;
    }
  };

  const renderCalendarDays = () => {
    const daysArray = [];
    
    // Empty cells for previous month
    for (let i = 0; i < firstDay; i++) {
      daysArray.push(<div key={`empty-${i}`} className="h-32 bg-gray-50 border border-gray-100"></div>);
    }

    // Days of current month
    for (let i = 1; i <= days; i++) {
      const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
      const dayPosts = posts.filter(p => p.date === dateStr);
      const isSelected = selectedDate === i;

      daysArray.push(
        <div 
          key={i} 
          onClick={() => setSelectedDate(i)}
          className={`h-32 border border-gray-100 p-2 transition-colors cursor-pointer hover:bg-gray-50 ${isSelected ? 'ring-2 ring-pink-500 ring-inset bg-pink-50' : 'bg-white'}`}
        >
          <div className="flex justify-between items-start mb-2">
            <span className={`text-sm font-medium ${isSelected ? 'text-pink-600' : 'text-gray-700'}`}>{i}</span>
            {dayPosts.length > 0 && (
              <span className="text-xs bg-gray-100 text-gray-600 px-1.5 rounded-full">{dayPosts.length}</span>
            )}
          </div>
          <div className="space-y-1 overflow-y-auto max-h-[80px]">
            {dayPosts.map(post => (
              <div key={post.id} className={`text-xs p-1 rounded truncate border ${getStatusColor(post.status)}`}>
                {post.title}
              </div>
            ))}
          </div>
        </div>
      );
    }
    return daysArray;
  };

  const selectedDatePosts = selectedDate 
    ? posts.filter(p => p.date === `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate).padStart(2, '0')}`)
    : [];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <CalendarIcon className="w-8 h-8 text-pink-600" />
              Content Calendar
            </h1>
            <p className="mt-2 text-gray-600">
              Plan, review, and approve social media content.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar View */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
              <h2 className="font-bold text-gray-800 text-lg">
                {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </h2>
              <div className="flex gap-2">
                <button onClick={handlePrevMonth} className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                </button>
                <button onClick={handleNextMonth} className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                  <ChevronRight className="w-5 h-5 text-gray-600" />
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-7 text-center py-2 border-b border-gray-200 bg-gray-50 text-sm font-medium text-gray-500">
              <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
            </div>
            
            <div className="grid grid-cols-7">
              {renderCalendarDays()}
            </div>
          </div>

          {/* Sidebar: Day Details */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                {selectedDate 
                  ? `Content for ${currentDate.toLocaleString('default', { month: 'short' })} ${selectedDate}`
                  : 'Select a date to view or add content'}
              </h3>

              {selectedDate ? (
                <>
                  {/* Add New Post */}
                  <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Schedule New Post</h4>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Post title..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none"
                        value={newPost.title}
                        onChange={e => setNewPost({...newPost, title: e.target.value})}
                      />
                      <div className="flex gap-2">
                        <select
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-pink-500 outline-none"
                          value={newPost.type}
                          onChange={e => setNewPost({...newPost, type: e.target.value})}
                        >
                          <option value="image">Image</option>
                          <option value="video">Video</option>
                          <option value="text">Text</option>
                        </select>
                        <button 
                          onClick={handleAddPost}
                          className="px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors text-sm font-medium"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Post List */}
                  <div className="space-y-4">
                    {selectedDatePosts.map(post => (
                      <div key={post.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                            {getTypeIcon(post.type)}
                            <span className="font-medium text-gray-900">{post.title}</span>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded-full uppercase font-bold ${getStatusColor(post.status)}`}>
                            {post.status}
                          </span>
                        </div>
                        
                        <div className="text-xs text-gray-500 mb-3 flex items-center gap-1">
                          <Upload className="w-3 h-3" /> {post.file}
                        </div>

                        <div className="flex gap-2 pt-2 border-t border-gray-100">
                          {post.status === 'draft' && (
                            <button 
                              onClick={() => updateStatus(post.id, 'ready')}
                              className="flex-1 py-1.5 text-xs font-medium bg-yellow-50 text-yellow-700 rounded hover:bg-yellow-100 transition-colors"
                            >
                              Mark Ready
                            </button>
                          )}
                          {post.status === 'ready' && (
                            <button 
                              onClick={() => updateStatus(post.id, 'approved')}
                              className="flex-1 py-1.5 text-xs font-medium bg-green-50 text-green-700 rounded hover:bg-green-100 transition-colors"
                            >
                              Approve
                            </button>
                          )}
                          {post.status === 'approved' && (
                            <button 
                              onClick={() => updateStatus(post.id, 'published')}
                              className="flex-1 py-1.5 text-xs font-medium bg-blue-50 text-blue-700 rounded hover:bg-blue-100 transition-colors"
                            >
                              Publish
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                    {selectedDatePosts.length === 0 && (
                      <p className="text-sm text-gray-500 text-center py-4">No posts scheduled for this day.</p>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                  <CalendarIcon className="w-12 h-12 mb-2 opacity-20" />
                  <p>Click a date on the calendar</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentCalendar;
