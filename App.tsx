
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';
import LandingPage from './components/LandingPage';
import Footer from './components/Footer';
import MindMapsPage from './components/MindMapsPage';
import QuizView from './components/QuizView';
import RulesPage from './components/RulesPage';
import PracticeMode from './components/PracticeMode';
import MockTestPage from './components/MockTestPage';
import RemindMePage from './components/RemindMePage';
import type { Language } from './types';

type View = 'landing' | 'chat' | 'mindmaps' | 'quiz' | 'rules' | 'practice' | 'mock-test' | 'previous' | 'remind-me';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>('ar');
  const [currentView, setCurrentView] = useState<View>('landing');
  const [initialPrompt, setInitialPrompt] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    if (localStorage.getItem('theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, [language]);

  const handleStartChat = (prompt?: string) => {
    if (prompt) {
      setInitialPrompt(prompt);
    }
    setCurrentView('chat');
  };
  
  const handleGoToLanding = () => {
    setCurrentView('landing');
    setInitialPrompt(undefined);
  };

  const renderView = () => {
    switch (currentView) {
      case 'landing':
        return (
          <LandingPage 
            language={language} 
            onStartChat={handleStartChat} 
            onStartMindMaps={() => setCurrentView('mindmaps')} 
            onStartQuiz={() => setCurrentView('quiz')}
            onStartRules={() => setCurrentView('rules')}
            onStartPractice={() => setCurrentView('practice')}
            onStartMockTest={() => setCurrentView('mock-test')}
            onStartPrevious={() => setCurrentView('previous')}
            onStartRemindMe={() => setCurrentView('remind-me')}
          />
        );
      case 'chat':
        return <ChatInterface language={language} initialPrompt={initialPrompt} setInitialPrompt={setInitialPrompt} />;
      case 'mindmaps':
        return <MindMapsPage language={language} />;
      case 'quiz':
        return <QuizView language={language} />;
      case 'rules':
        return <RulesPage language={language} onStartChat={handleStartChat} />;
      case 'practice':
        return <PracticeMode language={language} mode="random" onExit={handleGoToLanding} />;
      case 'previous':
        return <PracticeMode language={language} mode="previous" onExit={handleGoToLanding} />;
      case 'mock-test':
        return <MockTestPage language={language} onStartChat={handleStartChat} />;
      case 'remind-me':
        return <RemindMePage language={language} onStartChat={handleStartChat} />;
      default:
        return null;
    }
  }

  return (
    <div className="flex flex-col h-screen font-sans text-gray-800 dark:text-gray-200 overflow-hidden relative">
      <Header
        language={language}
        setLanguage={setLanguage}
        onHomeClick={currentView !== 'landing' ? handleGoToLanding : undefined}
      />
      
      <main className="flex-1 w-full relative flex flex-col overflow-hidden">
         {/* Removed outer padding and borders for immersive feel */}
         <div className="flex-1 w-full h-full overflow-hidden relative">
             {renderView()}
         </div>
      </main>

      {/* Footer is only shown on landing page to maximize space elsewhere, or we can keep it if needed. 
          Given the request 'Remove the footer... making it a smart assistant', it sounds like a permanent credit line.
          I'll show it everywhere but Chat to save space.
      */}
      {currentView !== 'chat' && <Footer />}
    </div>
  );
};

export default App;
