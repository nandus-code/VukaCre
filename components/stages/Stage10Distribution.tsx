
import React, { useState, useContext, useCallback } from 'react';
import { ProjectContext } from '../../App';
import { ProjectContextType } from '../../types';
import { generateMarketingMaterials } from '../../services/geminiService';
import Button from '../common/Button';
import Card from '../common/Card';

interface Stage10Props {
    moveToNextStage: () => void;
}

const Stage10Distribution: React.FC<Stage10Props> = ({ moveToNextStage }) => {
    const { project, setProject } = useContext(ProjectContext) as ProjectContextType;
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        try {
            const materials = await generateMarketingMaterials(project);
            setProject(p => ({ ...p, marketingMaterials: materials }));
        } catch (err) {
            setError("Failed to generate marketing materials.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [project, setProject]);

    return (
        <div>
            <h2 className="text-2xl font-bold mb-2">Distribution & Monetization</h2>
            <p className="text-dark-text-secondary mb-6">Generate marketing assets to promote your series and get it in front of an audience.</p>

            <Card className="text-center">
                <h3 className="text-lg font-bold text-white">Repurpose Your Content</h3>
                <p className="text-dark-text-secondary mt-1 mb-4">Generate ideas for trailers, social media clips, and more.</p>
                <Button onClick={handleGenerate} isLoading={isLoading}>
                    Generate Marketing Samples
                </Button>
            </Card>

            {error && <p className="text-red-400 mt-4 text-center">{error}</p>}
            
            {project.marketingMaterials && (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 animate-fade-in">
                    <div>
                        <h3 className="text-lg font-bold text-white mb-4">TikTok Teaser Ideas</h3>
                        <div className="space-y-4">
                           {project.marketingMaterials.tiktok_ideas.map((idea, index) => (
                               <Card key={index}>
                                   <p className="font-semibold text-white">Idea {index + 1}</p>
                                   <p className="text-sm text-dark-text-secondary mt-1">{idea.idea}</p>
                                   <p className="text-xs text-brand-accent mt-2">Audio: <span className="italic">{idea.audio_suggestion}</span></p>
                               </Card>
                           ))}
                        </div>
                    </div>
                     <div>
                        <h3 className="text-lg font-bold text-white mb-4">Instagram Post Captions</h3>
                         <div className="space-y-4">
                            {project.marketingMaterials.instagram_captions.map((caption, index) => (
                                <Card key={index}>
                                    <p className="text-sm text-dark-text-secondary italic">"{caption}"</p>
                                </Card>
                            ))}
                         </div>
                    </div>
                </div>
            )}


            <div className="mt-8 flex justify-end">
                <Button onClick={moveToNextStage}>
                    Finish & Start New Project
                </Button>
            </div>
        </div>
    );
};

export default Stage10Distribution;
