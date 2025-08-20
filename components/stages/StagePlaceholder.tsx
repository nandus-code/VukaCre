
import React from 'react';
import { Stage } from '../../types';
import Card from '../common/Card';

interface StagePlaceholderProps {
    stage: Stage;
    moveToNextStage: () => void;
}

const StagePlaceholder: React.FC<StagePlaceholderProps> = ({ stage, moveToNextStage }) => {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-2">{stage.title}</h2>
            <p className="text-dark-text-secondary mb-6">{stage.description}</p>
            
            <Card className="flex flex-col items-center justify-center text-center h-96">
                <div className="bg-dark-border p-4 rounded-full mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-brand-accent">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.572L16.5 21.75l-.398-1.178a3.375 3.375 0 00-2.455-2.456L12.75 18l1.178-.398a3.375 3.375 0 002.455-2.456L16.5 14.25l.398 1.178a3.375 3.375 0 002.456 2.456L20.25 18l-1.178.398a3.375 3.375 0 00-2.456 2.456z" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-white">Coming Soon!</h3>
                <p className="text-dark-text-secondary mt-2 max-w-md">This stage is currently under development. We're working hard to bring you a full suite of tools to manage your creative process.</p>
            </Card>
        </div>
    );
};

export default StagePlaceholder;
