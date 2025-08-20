
import React, { useState, useContext, useCallback } from 'react';
import { ProjectContext } from '../../App';
import { ProjectContextType, Script, StoryboardPanel, Shot } from '../../types';
import { generateStoryboard, generateShotList } from '../../services/geminiService';
import Button from '../common/Button';
import Card from '../common/Card';

interface Stage5Props {
    moveToNextStage: () => void;
}

const Stage5ProductionManagement: React.FC<Stage5Props> = ({ moveToNextStage }) => {
    const { project, setProject } = useContext(ProjectContext) as ProjectContextType;
    const [selectedEpisode, setSelectedEpisode] = useState<Script | null>(project.pilotScript);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const allEpisodes = [
        ...(project.pilotScript ? [project.pilotScript] : []),
        ...project.scripts
    ];

    const handleGenerateAssets = useCallback(async (episode: Script) => {
        if (!episode) return;
        setSelectedEpisode(episode);
        
        if (project.storyboards[episode.episode] && project.shotLists[episode.episode]) {
            return; 
        }

        setIsLoading(true);
        setError(null);
        try {
            const [storyboard, shotList] = await Promise.all([
                generateStoryboard(episode),
                generateShotList(episode),
            ]);
            setProject(p => ({
                ...p,
                storyboards: { ...p.storyboards, [episode.episode]: storyboard },
                shotLists: { ...p.shotLists, [episode.episode]: shotList },
            }));
        } catch (err) {
            setError("Failed to generate production assets. Please try again.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [project.storyboards, project.shotLists, setProject]);

    const currentStoryboard = selectedEpisode ? project.storyboards[selectedEpisode.episode] : null;
    const currentShotList = selectedEpisode ? project.shotLists[selectedEpisode.episode] : null;

    return (
        <div>
            <h2 className="text-2xl font-bold mb-2">Production Management</h2>
            <p className="text-dark-text-secondary mb-6">Generate storyboards and shot lists for each episode to create a clear filming plan.</p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-1">
                    <h3 className="text-lg font-bold text-white mb-4">1. Select Episode</h3>
                     <select
                        onChange={(e) => {
                            const episode = allEpisodes.find(ep => ep.episode === parseInt(e.target.value)) || null;
                            handleGenerateAssets(episode as Script);
                        }}
                        value={selectedEpisode?.episode || ""}
                        className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary"
                    >
                        {allEpisodes.map(ep => (
                            <option key={ep.episode} value={ep.episode}>
                                Episode {ep.episode}: {ep.title}
                            </option>
                        ))}
                    </select>

                    <div className="mt-6">
                         <h3 className="text-lg font-bold text-white mb-4">2. Shot List</h3>
                         {currentShotList ? (
                             <div className="space-y-3 text-sm max-h-96 overflow-y-auto pr-2">
                                 {currentShotList.map(shot => (
                                     <div key={shot.shot_number} className="pb-2 border-b border-dark-border">
                                        <p className="font-bold text-dark-text-secondary">SHOT {shot.shot_number} - {shot.shot_type}</p>
                                        <p className="text-dark-text">{shot.description}</p>
                                     </div>
                                 ))}
                             </div>
                         ) : (
                             <p className="text-dark-text-secondary text-sm">Your shot list will appear here.</p>
                         )}
                    </div>

                </Card>

                <div className="lg:col-span-2">
                    <h3 className="text-lg font-bold text-white mb-4">3. Storyboard</h3>
                    {isLoading ? (
                        <Card className="flex items-center justify-center h-full"><p>Generating assets...</p></Card>
                    ) : error ? (
                        <Card className="text-red-400">{error}</Card>
                    ) : currentStoryboard ? (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-[70vh] overflow-y-auto pr-2">
                            {currentStoryboard.map(panel => (
                                <Card key={panel.panel_number} className="flex flex-col">
                                    <p className="font-bold text-sm text-brand-accent">PANEL {panel.panel_number}</p>
                                    <p className="font-semibold text-xs text-dark-text-secondary mb-2">{panel.shot_type} - {panel.camera_angle}</p>
                                    <p className="text-xs text-dark-text flex-1">{panel.description}</p>
                                </Card>
                            ))}
                        </div>
                    ) : (
                         <Card className="text-center text-dark-text-secondary py-24">
                            <p>Select an episode to generate and view its storyboard.</p>
                        </Card>
                    )}
                </div>
            </div>

            <div className="mt-8 flex justify-end">
                <Button onClick={moveToNextStage} disabled={Object.keys(project.storyboards).length === 0}>
                    Next: Casting & Talent
                </Button>
            </div>
        </div>
    );
};

export default Stage5ProductionManagement;
