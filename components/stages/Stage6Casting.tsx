
import React, { useState, useContext, useEffect, useCallback } from 'react';
import { ProjectContext } from '../../App';
import { ProjectContextType } from '../../types';
import { generateCharacterBreakdowns } from '../../services/geminiService';
import Button from '../common/Button';
import Card from '../common/Card';

interface Stage6Props {
    moveToNextStage: () => void;
}

const Stage6Casting: React.FC<Stage6Props> = ({ moveToNextStage }) => {
    const { project, setProject } = useContext(ProjectContext) as ProjectContextType;
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateBreakdowns = useCallback(async () => {
        if (!project.pilotScript || project.characterProfiles.length > 0) return;

        setIsLoading(true);
        setError(null);
        try {
            const profiles = await generateCharacterBreakdowns(project);
            setProject(p => ({ ...p, characterProfiles: profiles }));
        } catch (err) {
            setError("Failed to generate character breakdowns. Please try again.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [project, setProject]);

    useEffect(() => {
        handleGenerateBreakdowns();
    }, [handleGenerateBreakdowns]);

    return (
        <div>
            <h2 className="text-2xl font-bold mb-2">Casting & Talent</h2>
            <p className="text-dark-text-secondary mb-6">Generate character breakdowns and audition materials to find the perfect cast.</p>

            {isLoading ? (
                 <Card className="flex items-center justify-center h-64"><p>Generating character profiles...</p></Card>
            ) : error ? (
                <Card className="text-red-400">{error}</Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {project.characterProfiles.map(profile => (
                        <Card key={profile.name}>
                            <h3 className="text-xl font-bold text-brand-accent">{profile.name}</h3>
                            <div className="flex flex-wrap gap-2 my-3">
                                {profile.key_traits.map(trait => (
                                     <span key={trait} className="text-xs bg-dark-bg text-dark-text-secondary px-2 py-1 rounded-full">
                                        {trait}
                                    </span>
                                ))}
                            </div>
                            <p className="text-sm text-dark-text-secondary mb-4">{profile.description}</p>
                            
                            <div className="bg-dark-bg p-3 rounded-md border border-dark-border">
                                <h4 className="text-sm font-semibold text-white mb-2">Audition Script</h4>
                                <p className="text-sm italic text-dark-text-secondary">"{profile.audition_script}"</p>
                            </div>
                             <Button variant="secondary" className="w-full mt-4 text-sm" disabled>Submit Audition (Coming Soon)</Button>
                        </Card>
                    ))}
                </div>
            )}

            <div className="mt-8">
                 <Card className="flex flex-col items-center justify-center text-center bg-dark-border/50">
                    <h3 className="text-xl font-bold text-white">Talent Marketplace</h3>
                    <p className="text-dark-text-secondary mt-2 max-w-md">Find, audition, and manage actors from a curated marketplace. Coming soon!</p>
                </Card>
            </div>

            <div className="mt-8 flex justify-end">
                <Button onClick={moveToNextStage} disabled={project.characterProfiles.length === 0}>
                    Next: Location Management
                </Button>
            </div>
        </div>
    );
};

export default Stage6Casting;
