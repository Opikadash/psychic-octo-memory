import React, { useState, useEffect } from 'react';
import { MessageCircle, Brain, Target, TrendingUp, Award, BookOpen, Heart, Zap, Star, Play, Pause, RotateCcw, CheckCircle } from 'lucide-react';

const LearnLitApp = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [studentName, setStudentName] = useState('Alex');
  const [mood, setMood] = useState('focused');
  const [studyStreak, setStudyStreak] = useState(7);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', content: "Hey Alex! I noticed you've been working on calculus for 45 minutes. How are you feeling about derivatives?", time: '2:30 PM' },
    { id: 2, sender: 'user', content: "I'm getting frustrated with these word problems", time: '2:31 PM' },
    { id: 3, sender: 'ai', content: "I understand that frustration! Let's break this down into smaller steps. I've noticed you learn best with visual examples. Want me to show you a real-world scenario?", time: '2:31 PM' }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [studySession, setStudySession] = useState({ active: false, subject: 'Biology', time: 0 });
  const [achievements, setAchievements] = useState([
    { id: 1, title: 'Math Master', description: '7-day study streak!', unlocked: true, icon: '🔥' },
    { id: 2, title: 'Night Owl', description: 'Late study session', unlocked: true, icon: '🦉' },
    { id: 3, title: 'Growth Mindset', description: 'Improved from C to B+', unlocked: false, icon: '📈' }
  ]);

  const [timer, setTimer] = useState(null);

  useEffect(() => {
    if (studySession.active && timer) {
      const interval = setInterval(() => {
        setStudySession(prev => ({ ...prev, time: prev.time + 1 }));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [studySession.active, timer]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return ${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')};
  };

  const startStudySession = () => {
    setStudySession(prev => ({ ...prev, active: true }));
    setTimer(true);
  };

  const pauseStudySession = () => {
    setStudySession(prev => ({ ...prev, active: false }));
  };

  const resetStudySession = () => {
    setStudySession(prev => ({ ...prev, active: false, time: 0 }));
    setTimer(false);
  };

  const sendMessage = () => {
    if (newMessage.trim()) {
      const userMsg = { id: messages.length + 1, sender: 'user', content: newMessage, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
      setMessages(prev => [...prev, userMsg]);
      
      // Simulate AI response
      setTimeout(() => {
        const aiResponses = [
          "That's a great question! Let me help you work through this step by step.",
          "I can see you're making good progress. Based on your learning style, try this approach...",
          "Don't worry, this topic trips up many students. Let's tackle it together!",
          "Excellent insight! You're really getting the hang of this concept."
        ];
        const aiMsg = { 
          id: messages.length + 2, 
          sender: 'ai', 
          content: aiResponses[Math.floor(Math.random() * aiResponses.length)], 
          time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
        };
        setMessages(prev => [...prev, aiMsg]);
      }, 1000);
      
      setNewMessage('');
    }
  };

  const moodColors = {
    excited: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    focused: 'bg-blue-100 text-blue-800 border-blue-300',
    stressed: 'bg-red-100 text-red-800 border-red-300',
    confident: 'bg-green-100 text-green-800 border-green-300',
    curious: 'bg-purple-100 text-purple-800 border-purple-300'
  };

  const renderDashboard = () => (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-2xl">
        <h1 className="text-2xl font-bold mb-2">Welcome back, {studentName}! 👋</h1>
        <p className="opacity-90">Ready to crush your goals today?</p>
        <div className="flex items-center mt-4 space-x-4">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5" />
            <span>{studyStreak} day streak!</span>
          </div>
          <div className={px-3 py-1 rounded-full border text-sm ${moodColors[mood]}}>
            <Heart className="w-4 h-4 inline mr-1" />
            Feeling {mood}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Study Time</p>
              <p className="text-2xl font-bold text-blue-600">4.2h</p>
            </div>
            <BookOpen className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Progress</p>
              <p className="text-2xl font-bold text-green-600">78%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Goals</p>
              <p className="text-2xl font-bold text-purple-600">5/7</p>
            </div>
            <Target className="w-8 h-8 text-purple-500" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Achievements</p>
              <p className="text-2xl font-bold text-orange-600">12</p>
            </div>
            <Award className="w-8 h-8 text-orange-500" />
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-white p-6 rounded-2xl border shadow-sm">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Brain className="w-5 h-5 mr-2 text-purple-500" />
          AI Insights & Recommendations
        </h3>
        <div className="space-y-3">
          <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
            <p className="text-sm"><strong>Study Pattern:</strong> You're most productive between 2-4 PM. Consider scheduling challenging topics during this time.</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-400">
            <p className="text-sm"><strong>Strength:</strong> Your visual learning style is helping with geometry. I'll continue providing diagrams and charts.</p>
          </div>
          <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-400">
            <p className="text-sm"><strong>Suggestion:</strong> Take a 10-minute break soon. Your focus typically dips after 45 minutes of continuous study.</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button 
          onClick={() => setCurrentView('study')}
          className="bg-gradient-to-r from-green-500 to-blue-500 text-white p-6 rounded-xl hover:shadow-lg transition-all"
        >
          <div className="flex items-center justify-between">
            <div className="text-left">
              <h3 className="font-semibold">Start Study Session</h3>
              <p className="text-sm opacity-90">Begin focused learning</p>
            </div>
            <Play className="w-8 h-8" />
          </div>
        </button>
        <button 
          onClick={() => setCurrentView('chat')}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-xl hover:shadow-lg transition-all"
        >
          <div className="flex items-center justify-between">
            <div className="text-left">
              <h3 className="font-semibold">Ask MindMentor</h3>
              <p className="text-sm opacity-90">Get instant help</p>
            </div>
            <MessageCircle className="w-8 h-8" />
          </div>
        </button>
      </div>
    </div>
  );

  const renderStudySession = () => (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Study Session: {studySession.subject}</h2>
          <div className="text-3xl font-mono text-blue-600">{formatTime(studySession.time)}</div>
        </div>
        
        <div className="flex space-x-4 mb-6">
          <button
            onClick={studySession.active ? pauseStudySession : startStudySession}
            className={`px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 ${
              studySession.active 
                ? 'bg-red-500 hover:bg-red-600 text-white' 
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {studySession.active ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{studySession.active ? 'Pause' : 'Start'}</span>
          </button>
          <button
            onClick={resetStudySession}
            className="px-6 py-3 rounded-lg font-semibold bg-gray-500 hover:bg-gray-600 text-white flex items-center space-x-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold mb-2">Today's Focus:</h3>
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="line-through text-gray-600">Review cell division process</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-gray-300 rounded-sm"></div>
              <span>Complete mitosis vs meiosis comparison</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-gray-300 rounded-sm"></div>
              <span>Practice quiz on chapter 12</span>
            </div>
          </div>
        </div>
      </div>

      {studySession.time > 30 && (
        <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
          <div className="flex items-center space-x-2">
            <Brain className="w-5 h-5 text-yellow-600" />
            <p className="text-yellow-800">
              <strong>AI Tip:</strong> You've been studying for {Math.floor(studySession.time / 60)} minutes. Consider taking a 5-minute break to maintain focus!
            </p>
          </div>
        </div>
      )}
    </div>
  );

  const renderChat = () => (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border shadow-sm h-96 flex flex-col">
        <div className="p-4 border-b">
          <h2 className="text-lg font-semibold flex items-center">
            <MessageCircle className="w-5 h-5 mr-2 text-blue-500" />
            Chat with MindMentor AI
          </h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map(message => (
            <div key={message.id} className={flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}}>
              <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                message.sender === 'user' 
                  ? 'bg-blue-500 text-white' 
                  : 'bg-gray-100 text-gray-800'
              }`}>
                <p className="text-sm">{message.content}</p>
                <p className={text-xs mt-1 ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}}>
                  {message.time}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="p-4 border-t">
          <div className="flex space-x-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Ask me anything about your studies..."
              className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={sendMessage}
              className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderAchievements = () => (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Your Achievements</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {achievements.map(achievement => (
          <div key={achievement.id} className={`p-6 rounded-xl border ${
            achievement.unlocked 
              ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200' 
              : 'bg-gray-50 border-gray-200 opacity-50'
          }`}>
            <div className="text-4xl mb-2">{achievement.icon}</div>
            <h3 className="font-bold text-lg">{achievement.title}</h3>
            <p className="text-sm text-gray-600">{achievement.description}</p>
            {achievement.unlocked && (
              <div className="mt-2 flex items-center text-sm text-green-600">
                <Star className="w-4 h-4 mr-1" />
                Unlocked!
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-800">MindMentor AI</h1>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
              <span className="font-medium">{studentName}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4">
          <nav className="flex space-x-8">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
              { id: 'study', label: 'Study Session', icon: BookOpen },
              { id: 'chat', label: 'AI Tutor', icon: MessageCircle },
              { id: 'achievements', label: 'Achievements', icon: Award }
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setCurrentView(id)}
                className={`py-4 px-2 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                  currentView === id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {currentView === 'dashboard' && renderDashboard()}
        {currentView === 'study' && renderStudySession()}
        {currentView === 'chat' && renderChat()}
        {currentView === 'achievements' && renderAchievements()}
      </div>
    </div>
  );
};

export default LearnLitApp;
