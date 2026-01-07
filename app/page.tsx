'use client';

import { useState } from 'react';
import Welcome from './components/Welcome';
import MiniGame from './components/MiniGame';
import Question from './components/Question';
import Success from './components/Success';

type Stage = 'welcome' | 'game' | 'question' | 'success';

export default function Home() {
  const [currentStage, setCurrentStage] = useState<Stage>('welcome');

  return (
    <div className="relative">
      {currentStage === 'welcome' && (
        <Welcome onNext={() => setCurrentStage('game')} />
      )}
      
      {currentStage === 'game' && (
        <MiniGame onComplete={() => setCurrentStage('question')} />
      )}
      
      {currentStage === 'question' && (
        <Question onYes={() => setCurrentStage('success')} />
      )}
      
      {currentStage === 'success' && (
        <Success />
      )}
    </div>
  );
}
