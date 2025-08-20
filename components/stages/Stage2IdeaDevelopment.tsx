
import React, { useState, useContext, useCallback } from 'react';
import { ProjectContext } from '../../App';
import { evaluateConcept } from '../../services/geminiService';
import { ProjectContextType } from '../../types';
import Button from '../common/Button';
import Card from '../common/Card';

interface Stage2Props {
    moveToNextStage: () => void;
}

const Stage2IdeaDevelopment: React.FC<Stage2Props> = ({ moveToNextStage }) => {
    const { project, setProject } = useContext(ProjectContext) as ProjectContextType;
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setProject(prev => ({ ...prev, [name]: value }));
    };

    const handleEvaluation = useCallback(async () => {
        if (!project.title || !project.logline) return;
        setIsLoading(true);
        setError(null);
        try {
            const result = await evaluateConcept(project.title, project.logline);
            setProject(prev => ({
                ...prev,
                conceptScore: result.score,
                conceptFeedback: `${result.feedback} ${result.improvement_suggestions.join(' ')}`
            }));
        } catch (err) {
            setError("Failed to evaluate concept. Please try again.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [project.title, project.logline, setProject]);

    return (
        <div>
            <h2 className="text-2xl font-bold mb-2">Idea Development & Validation</h2>
            <p className="text-dark-text-secondary mb-6">Structure your idea and get AI-powered feedback before you proceed.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <h3 className="text-lg font-bold text-white mb-4">1. Define Your Concept</h3>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-dark-text-secondary mb-1">Project Title</label>
                            <input
                                type="text"
                                name="title"
                                id="title"
                                value={project.title}
                                onChange={handleInputChange}
                                className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-white focus:ring-brand-purple focus:border-brand-purple"
                                placeholder="e.g., Cyber Snacks"
                            />
                        </div>
                        <div>
                            <label htmlFor="logline" className="block text-sm font-medium text-dark-text-secondary mb-1">Logline</label>
                            <textarea
                                name="logline"
                                id="logline"
                                value={project.logline}
                                onChange={handleInputChange}
                                rows={3}
                                className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-white focus:ring-brand-purple focus:border-brand-purple"
                                placeholder="A one-sentence summary of your show."
                            />
                        </div>
                         <div>
                            <label htmlFor="genre" className="block text-sm font-medium text-dark-text-secondary mb-1">Genre</label>
                            <input
                                type="text"
                                name="genre"
                                id="genre"
                                value={project.genre}
                                onChange={handleInputChange}
                                className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-white focus:ring-brand-purple focus:border-brand-purple"
                                placeholder="Selected from previous step"
                            />
                        </div>
                    </div>
                    <Button onClick={handleEvaluation} isLoading={isLoading} disabled={!project.title || !project.logline} className="mt-6 w-full">
                        Evaluate Concept
                    </Button>
                </Card>

                <Card className={project.conceptScore === null ? "flex items-center justify-center text-center bg-dark-card" : ""}>
                     {project.conceptScore === null ? (
                        <div className="text-dark-text-secondary">
                            <h3 className="text-lg font-bold text-white mb-2">2. AI Evaluation</h3>
                            <p>Your concept's viability score and feedback will appear here.</p>
                        </div>
                     ) : (
                         <div>
                            <h3 className="text-lg font-bold text-white mb-4">AI Evaluation Result</h3>
                            <div className="flex items-center gap-4 mb-4">
                                <div className={`w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold ${project.conceptScore >= 70 ? 'bg-emerald-500/20 text-emerald-400' : project.conceptScore >= 40 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>
                                    {project.conceptScore}
                                </div>
                                <div>
                                    <p className="font-semibold text-white">Viability Score</p>
                                    <p className="text-sm text-dark-text-secondary">Based on trends and engagement potential.</p>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold text-white mb-2">Feedback & Suggestions</h4>
                                <p className="text-sm text-dark-text-secondary whitespace-pre-wrap">{project.conceptFeedback}</p>
                            </div>
                         </div>
                     )}
                </Card>
            </div>
            {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
            <div className="mt-8 flex justify-end">
                <Button onClick={moveToNextStage} disabled={project.conceptScore === null || project.conceptScore < 50}>
                    {project.conceptScore !== null && project.conceptScore < 50 ? 'Score Too Low to Proceed' : 'Next: Story Development'}
                </Button>
            </div>
        </div>
    );
};

export default Stage2IdeaDevelopment;
