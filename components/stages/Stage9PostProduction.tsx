
import React from 'react';
import Button from '../common/Button';
import Card from '../common/Card';

interface Stage9Props {
    moveToNextStage: () => void;
}

const EDITORS = [
    { name: 'Thabo Ndlovu', speciality: 'Short-Form Drama & Pacing', contact: 'thabo.edits@email.com', rate: '$$' },
    { name: 'Aisha Patel', speciality: 'Color Grading & Visual Tone', contact: 'aisha.color@email.com', rate: '$$$' },
    { name: 'Leo van der Merwe', speciality: 'Sound Design & Mixing', contact: 'leo.sound@email.com', rate: '$$' },
];

const Stage9PostProduction: React.FC<Stage9Props> = ({ moveToNextStage }) => {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-2">Post-Production & Feedback</h2>
            <p className="text-dark-text-secondary mb-6">Polish your episodes with professional editing or use upcoming in-app tools.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <h3 className="text-lg font-bold text-white mb-4">Hire a Professional Editor</h3>
                    <div className="space-y-4">
                        {EDITORS.map(editor => (
                             <Card key={editor.name}>
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h4 className="font-bold text-white">{editor.name}</h4>
                                        <p className="text-sm text-brand-accent font-semibold">{editor.speciality}</p>
                                        <p className="text-xs text-dark-text-secondary mt-1">{editor.contact}</p>
                                    </div>
                                    <span className="text-sm font-bold text-dark-text">{editor.rate}</span>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                 <div>
                     <h3 className="text-lg font-bold text-white mb-4">Editing Tools</h3>
                     <Card className="flex flex-col items-center justify-center text-center h-full bg-dark-border/50">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-brand-accent mb-3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                        </svg>
                        <h3 className="text-xl font-bold text-white">In-App Editor</h3>
                        <p className="text-dark-text-secondary mt-2 max-w-md">A powerful, CapCut-style editor is coming soon! Edit, add filters, subtitles, and music right within Vuka Create.</p>
                    </Card>
                </div>
            </div>

            <div className="mt-8 flex justify-end">
                <Button onClick={moveToNextStage}>
                    Next: Distribution
                </Button>
            </div>
        </div>
    );
};

export default Stage9PostProduction;
