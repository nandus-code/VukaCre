
import React from 'react';
import { WORKFLOW_STAGES } from '../constants';
import { WorkflowStage } from '../types';
import { logoBase64 } from '../assets/logo';

interface SidebarProps {
  currentStage: WorkflowStage;
  setCurrentStage: (stage: WorkflowStage) => void;
}

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-emerald-400">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
    </svg>
);


const Sidebar: React.FC<SidebarProps> = ({ currentStage, setCurrentStage }) => {
    const currentIndex = WORKFLOW_STAGES.findIndex(stage => stage.id === currentStage);

    return (
        <aside className="fixed top-0 left-0 w-64 h-full bg-dark-card border-r border-dark-border p-6 overflow-y-auto">
            <div className="flex items-center gap-3 mb-10">
                <img src={logoBase64} alt="Vuka Logo" className="w-10 h-10" />
                <h1 className="text-xl font-bold text-white">Vuka Create</h1>
            </div>
            <nav>
                <ul>
                    {WORKFLOW_STAGES.map((stage, index) => (
                        <li key={stage.id} className="mb-1">
                            <button
                                onClick={() => setCurrentStage(stage.id)}
                                className={`w-full text-left flex items-center gap-4 p-3 rounded-lg transition-colors duration-200 ${
                                    currentStage === stage.id
                                        ? 'bg-brand-primary text-white'
                                        : 'hover:bg-dark-border text-dark-text-secondary'
                                }`}
                            >
                                <div className="flex-shrink-0">
                                    {index < currentIndex ? (
                                        <CheckIcon />
                                    ) : (
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                            currentStage === stage.id ? 'border-white' : 'border-dark-text-secondary'
                                        }`}>
                                            {currentStage === stage.id && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <p className={`font-semibold text-sm ${currentStage === stage.id ? 'text-white' : 'text-dark-text'}`}>{stage.title}</p>
                                </div>
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
};

export default Sidebar;