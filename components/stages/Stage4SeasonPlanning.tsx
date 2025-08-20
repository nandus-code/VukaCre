
import React, { useState, useContext, useCallback } from 'react';
import { ProjectContext } from '../../App';
import { ProjectContextType } from '../../types';
import { generateScript } from '../../services/geminiService';
import Button from '../common/Button';
import Card from '../common/Card';
import ScriptViewer from '../common/ScriptViewer';

interface Stage4Props {
    moveToNextStage: () => void;
}

const Stage4SeasonPlanning: React.FC<Stage4Props> = ({ moveToNextStage }) => {
    const { project, setProject } = useContext(ProjectContext) as ProjectContextType;
    const [isLoading, setIsLoading] = useState(false);
    const [isBulkGenerating, setIsBulkGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateOneScript = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const nextEpisodeNumber = project.scripts.length + 1 + (project.pilotScript ? 1 : 0);
            const newScript = await generateScript(project, nextEpisodeNumber);
            setProject(prev => ({ ...prev, scripts: [...prev.scripts, newScript] }));
        } catch (err) {
            setError("Failed to generate script. Please try again.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [project, setProject]);

    const handleGenerateAllScripts = useCallback(async () => {
        setIsBulkGenerating(true);
        setError(null);
        let currentScripts = [...project.scripts];
        const pilotOffset = project.pilotScript ? 1 : 0;

        for (let i = currentScripts.length; i < project.seasonSize - pilotOffset; i++) {
            const nextEpisodeNumber = i + 1 + pilotOffset;
            try {
                const newScript = await generateScript(project, nextEpisodeNumber);
                currentScripts.push(newScript);
                setProject(prev => ({...prev, scripts: [...currentScripts]}));
            } catch (err) {
                setError(`Failed to generate episode ${nextEpisodeNumber}. Process stopped.`);
                console.error(err);
                break; 
            }
        }
        setIsBulkGenerating(false);
    }, [project, setProject]);
    
    const totalEpisodesInProject = (project.pilotScript ? 1 : 0) + project.scripts.length;
    const canGenerateMore = totalEpisodesInProject < project.seasonSize;

    const scriptsToShow = [
        ...(project.pilotScript ? [project.pilotScript] : []),
        ...project.scripts
    ].slice().reverse();

    return (
        <div>
            <h2 className="text-2xl font-bold mb-2">Season Planning</h2>
            <p className="text-dark-text-secondary mb-6">Scale your concept into a full season with AI-generated scripts.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card className="md:col-span-1">
                    <h3 className="text-lg font-bold text-white mb-4">Configuration</h3>
                    <div>
                        <label htmlFor="seasonSize" className="block text-sm font-medium text-dark-text-secondary mb-1">Season Size</label>
                         <select
                            id="seasonSize"
                            name="seasonSize"
                            value={project.seasonSize}
                            onChange={(e) => setProject(p => ({...p, seasonSize: parseInt(e.target.value, 10) as any, scripts: []}))}
                            className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-white focus:ring-brand-primary focus:border-brand-primary"
                        >
                            <option value="10">10 Episodes</option>
                            <option value="30">30 Episodes</option>
                            <option value="50">50 Episodes</option>
                            <option value="100">100 Episodes</option>
                        </select>
                    </div>

                    <div className="mt-6">
                        <p className="text-sm font-medium text-dark-text-secondary">Progress</p>
                        <div className="w-full bg-dark-border rounded-full h-2.5 mt-2">
                             <div className="bg-brand-primary h-2.5 rounded-full" style={{ width: `${(totalEpisodesInProject / project.seasonSize) * 100}%` }}></div>
                        </div>
                        <p className="text-xs text-right mt-1 text-dark-text-secondary">{totalEpisodesInProject} / {project.seasonSize} Episodes Generated</p>
                    </div>

                    <div className="mt-6 space-y-3">
                        <Button onClick={handleGenerateOneScript} isLoading={isLoading} disabled={!canGenerateMore || isBulkGenerating} className="w-full">
                            {canGenerateMore ? `Generate Episode ${totalEpisodesInProject + 1}` : 'All Episodes Generated'}
                        </Button>
                        <Button onClick={handleGenerateAllScripts} isLoading={isBulkGenerating} disabled={!canGenerateMore || isLoading} className="w-full" variant="secondary">
                            {isBulkGenerating ? `Generating... (${totalEpisodesInProject}/${project.seasonSize})` : 'Generate Full Season'}
                        </Button>
                    </div>
                     {error && <p className="text-red-400 mt-2 text-sm">{error}</p>}
                </Card>

                <div className="md:col-span-2 space-y-6">
                    <h3 className="text-lg font-bold text-white">Generated Scripts</h3>
                    {scriptsToShow.length === 0 ? (
                        <Card className="text-center text-dark-text-secondary py-12">
                            Your pilot and episode scripts will appear here.
                        </Card>
                    ) : (
                        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                            {scriptsToShow.map(script => (
                                <ScriptViewer key={script.episode} script={script} />
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-8 flex justify-end">
                <Button onClick={moveToNextStage} disabled={totalEpisodesInProject === 0}>
                    Next: Production Management
                </Button>
            </div>
        </div>
    );
};

export default Stage4SeasonPlanning;
