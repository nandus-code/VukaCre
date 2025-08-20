
import React from 'react';
import { Script } from '../../types';
import Card from './Card';

interface ScriptViewerProps {
    script: Script;
}

const ScriptViewer: React.FC<ScriptViewerProps> = ({ script }) => (
    <Card>
        <h4 className="text-lg font-bold text-brand-accent mb-1">
            Ep {script.episode}: {script.title}
            {script.episode === 1 && <span className="text-xs font-medium bg-brand-accent/20 text-brand-accent py-1 px-2 rounded-full ml-2">PILOT</span>}
        </h4>
        <p className="text-sm italic text-dark-text-secondary mb-4">{script.logline}</p>
        <div className="space-y-4 text-sm">
            {script.scenes.map(scene => (
                <div key={scene.scene_number}>
                    <p className="font-bold text-dark-text-secondary">SCENE {scene.scene_number} - {scene.setting.toUpperCase()}</p>
                    <p className="my-1 text-dark-text">{scene.description}</p>
                    <div className="pl-4 border-l-2 border-dark-border ml-2 space-y-2 mt-2">
                        {scene.dialogue.map((d, i) => (
                            <div key={i}>
                                <p className="font-semibold text-dark-text">{d.character}</p>
                                <p className="text-dark-text-secondary">{d.line}</p>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
            <div className="pt-4 mt-4 border-t border-dark-border">
                <p className="font-bold text-dark-text-secondary">CLIFFHANGER</p>
                <p className="text-dark-text">{script.cliffhanger}</p>
            </div>
        </div>
    </Card>
);

export default ScriptViewer;
