
import React, { useState, useContext, useEffect, useCallback } from 'react';
import { ProjectContext } from '../../App';
import { generatePitch, generatePilotScript } from '../../services/geminiService';
import { EpisodeLength, ProjectContextType } from '../../types';
import Button from '../common/Button';
import Card from '../common/Card';
import ScriptViewer from '../common/ScriptViewer';

interface Stage3Props {
    moveToNextStage: () => void;
}

const EPISODE_LENGTHS: EpisodeLength[] = ['1 min', '1-3 min', '5 min'];

const Stage3StoryDevelopment: React.FC<Stage3Props> = ({ moveToNextStage }) => {
    const { project, setProject } = useContext(ProjectContext) as ProjectContextType;
    const [isPitchLoading, setIsPitchLoading] = useState(false);
    const [isScriptLoading, setIsScriptLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGeneratePitch = useCallback(async () => {
        if (!project.title || !project.logline) return;
        setIsPitchLoading(true);
        setError(null);
        try {
            const pitchText = await generatePitch(project.title, project.logline);
            setProject(p => ({ ...p, pitch: pitchText }));
        } catch (err) {
            setError("Failed to generate pitch. Please try again or write your own.");
        } finally {
            setIsPitchLoading(false);
        }
    }, [project.title, project.logline, setProject]);

    useEffect(() => {
        if (!project.pitch && project.title && project.logline) {
            handleGeneratePitch();
        }
    }, [project.pitch, project.title, project.logline, handleGeneratePitch]);

    const handleGenerateScript = useCallback(async () => {
        if (!project.pitch) return;
        setIsScriptLoading(true);
        setError(null);
        try {
            const script = await generatePilotScript(project.pitch, project.storyDetails, project.episodeLength);
            setProject(p => ({ ...p, pilotScript: script, scripts: [] })); // Reset season scripts if pilot changes
        } catch (err) {
            setError("Failed to generate pilot script. Please try again.");
        } finally {
            setIsScriptLoading(false);
        }
    }, [project.pitch, project.storyDetails, project.episodeLength, setProject]);

    return (
        <div>
            <h2 className="text-2xl font-bold mb-2">Story Development</h2>
            <p className="text-dark-text-secondary mb-6">Flesh out your idea into a full pitch and generate a pilot script to serve as your creative foundation.</p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <Card>
                        <h3 className="text-lg font-bold text-white mb-4">1. The Pitch</h3>
                        <p className="text-sm text-dark-text-secondary mb-2">We've generated a pitch based on your concept. Feel free to edit and refine it.</p>
                        {isPitchLoading ? (
                             <div className="w-full h-40 bg-dark-bg border border-dark-border rounded-md flex items-center justify-center">
                                 <p className="text-dark-text-secondary">Generating pitch...</p>
                            </div>
                        ) : (
                            <textarea
                                value={project.pitch}
                                onChange={e => setProject(p => ({ ...p, pitch: e.target.value }))}
                                rows={8}
                                className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary"
                                placeholder="Your detailed pitch goes here..."
                            />
                        )}
                    </Card>
                     <Card>
                        <h3 className="text-lg font-bold text-white mb-4">2. Add Your Creative Details</h3>
                        <p className="text-sm text-dark-text-secondary mb-2">Add character bios, world rules, tone, or key plot points for the AI to use.</p>
                        <textarea
                            value={project.storyDetails}
                            onChange={e => setProject(p => ({ ...p, storyDetails: e.target.value }))}
                            rows={5}
                            className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary"
                            placeholder="e.g., Character A is secretly a time traveler. The tone is dark comedy..."
                        />
                    </Card>
                     <Card>
                        <h3 className="text-lg font-bold text-white mb-4">3. Set Episode Length</h3>
                        <p className="text-sm text-dark-text-secondary mb-3">This will determine the length for the pilot and all subsequent episodes.</p>
                        <div className="flex gap-4">
                           {EPISODE_LENGTHS.map(len => (
                                <button key={len} onClick={() => setProject(p => ({...p, episodeLength: len}))}
                                className={`flex-1 p-3 rounded-lg text-center font-semibold transition-all duration-200 border-2 ${project.episodeLength === len ? 'bg-brand-primary border-brand-primary text-white' : 'bg-dark-card border-dark-border hover:border-brand-accent'}`}
                                >
                                    {len}
                                </button>
                           ))}
                        </div>
                    </Card>
                </div>
                <div className="space-y-6">
                    <Card>
                        <Button onClick={handleGenerateScript} isLoading={isScriptLoading} disabled={!project.pitch} className="w-full">
                           Generate Pilot Script
                        </Button>
                         {error && <p className="text-red-400 mt-2 text-sm text-center">{error}</p>}
                    </Card>

                    <h3 className="text-lg font-bold text-white">4. Pilot Script</h3>
                    {project.pilotScript ? (
                        <div className="max-h-[60vh] overflow-y-auto pr-2">
                             <ScriptViewer script={project.pilotScript} />
                        </div>
                    ) : (
                        <Card className="text-center text-dark-text-secondary py-24">
                            <p>Your generated pilot script will appear here.</p>
                        </Card>
                    )}
                </div>
            </div>

            <div className="mt-8 flex justify-end">
                <Button onClick={moveToNextStage} disabled={!project.pilotScript}>
                    Next: Season Planning
                </Button>
            </div>
        </div>
    );
};

export default Stage3StoryDevelopment;
