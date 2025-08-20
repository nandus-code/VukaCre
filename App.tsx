
import React, { useState, useMemo } from 'react';
import { Project, WorkflowStage, ProjectContextType } from './types';
import { WORKFLOW_STAGES } from './constants';
import Sidebar from './components/Sidebar';
import Stage1Inspiration from './components/stages/Stage1Inspiration';
import Stage2IdeaDevelopment from './components/stages/Stage2IdeaDevelopment';
import Stage3StoryDevelopment from './components/stages/Stage3StoryDevelopment';
import Stage4SeasonPlanning from './components/stages/Stage4SeasonPlanning';
import Stage5ProductionManagement from './components/stages/Stage5ProductionManagement';
import Stage6Casting from './components/stages/Stage6Casting';
import Stage7Location from './components/stages/Stage7Location';
import Stage8Filming from './components/stages/Stage8Filming';
import Stage9PostProduction from './components/stages/Stage9PostProduction';
import Stage10Distribution from './components/stages/Stage10Distribution';
import StagePlaceholder from './components/stages/StagePlaceholder';
import Header from './components/Header';
import Home from './components/Home';

export const ProjectContext = React.createContext<ProjectContextType | null>(null);

const App: React.FC = () => {
  const [isAppStarted, setIsAppStarted] = useState(false);
  const [currentStage, setCurrentStage] = useState<WorkflowStage>(WorkflowStage.INSPIRATION);
  const [project, setProject] = useState<Project>({
    title: '',
    genre: '',
    logline: '',
    conceptScore: null,
    conceptFeedback: '',
    pitch: '',
    storyDetails: '',
    episodeLength: '1-3 min',
    pilotScript: null,
    seasonSize: 30,
    scripts: [],
    storyboards: {},
    shotLists: {},
    characterProfiles: [],
    marketingMaterials: null,
  });

  const contextValue = useMemo(() => ({ project, setProject }), [project]);
  
  const getNextStage = (stage: WorkflowStage) => {
      const currentStageIndex = WORKFLOW_STAGES.findIndex(s => s.id === stage);
      return WORKFLOW_STAGES[currentStageIndex + 1] ? WORKFLOW_STAGES[currentStageIndex + 1].id : WORKFLOW_STAGES[0].id;
  }

  const renderCurrentStage = () => {
    switch (currentStage) {
      case WorkflowStage.INSPIRATION:
        return <Stage1Inspiration moveToNextStage={() => setCurrentStage(WorkflowStage.IDEA_DEVELOPMENT)} />;
      case WorkflowStage.IDEA_DEVELOPMENT:
        return <Stage2IdeaDevelopment moveToNextStage={() => setCurrentStage(WorkflowStage.STORY_DEVELOPMENT)} />;
      case WorkflowStage.STORY_DEVELOPMENT:
        return <Stage3StoryDevelopment moveToNextStage={() => setCurrentStage(WorkflowStage.SEASON_PLANNING)} />;
      case WorkflowStage.SEASON_PLANNING:
        return <Stage4SeasonPlanning moveToNextStage={() => setCurrentStage(WorkflowStage.PRODUCTION_MANAGEMENT)} />;
      case WorkflowStage.PRODUCTION_MANAGEMENT:
        return <Stage5ProductionManagement moveToNextStage={() => setCurrentStage(WorkflowStage.CASTING)} />;
      case WorkflowStage.CASTING:
        return <Stage6Casting moveToNextStage={() => setCurrentStage(WorkflowStage.LOCATION)} />;
      case WorkflowStage.LOCATION:
        return <Stage7Location moveToNextStage={() => setCurrentStage(WorkflowStage.FILMING)} />;
      case WorkflowStage.FILMING:
        return <Stage8Filming moveToNextStage={() => setCurrentStage(WorkflowStage.POST_PRODUCTION)} />;
      case WorkflowStage.POST_PRODUCTION:
        return <Stage9PostProduction moveToNextStage={() => setCurrentStage(WorkflowStage.DISTRIBUTION)} />;
       case WorkflowStage.DISTRIBUTION:
        return <Stage10Distribution moveToNextStage={() => setCurrentStage(WorkflowStage.INSPIRATION)} />; // Loop back for now
      default:
        const stageData = WORKFLOW_STAGES.find(s => s.id === currentStage);
        return stageData ? <StagePlaceholder stage={stageData} moveToNextStage={() => setCurrentStage(getNextStage(currentStage))} /> : <div>Stage not found</div>;
    }
  };

  if (!isAppStarted) {
    return <Home onStart={() => setIsAppStarted(true)} />;
  }

  return (
    <ProjectContext.Provider value={contextValue}>
      <div className="min-h-screen flex font-sans bg-dark-bg text-dark-text">
        <Sidebar currentStage={currentStage} setCurrentStage={setCurrentStage} />
        <main className="flex-1 p-8 ml-64">
           <Header />
          {renderCurrentStage()}
        </main>
      </div>
    </ProjectContext.Provider>
  );
};

export default App;
