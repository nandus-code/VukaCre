
import React, { useState } from 'react';
import Button from '../common/Button';
import Card from '../common/Card';

interface Stage7Props {
    moveToNextStage: () => void;
}

type Environment = 'Studio' | 'On Location' | 'Green Screen' | 'Animation';

const PROVIDERS: Record<Environment, { name: string, speciality: string, location: string }[]> = {
    'Studio': [
        { name: 'Jozi Film Hub', speciality: 'Multi-set sound stages', location: 'Johannesburg' },
        { name: 'Cape Town Creative Sets', speciality: 'Boutique studio spaces', location: 'Cape Town' },
        { name: 'Durbs Digital Den', speciality: 'Green screen & VFX stages', location: 'Durban' },
    ],
    'On Location': [
        { name: 'Mzansi Locations', speciality: 'Urban & rural location scouting', location: 'National' },
        { name: 'Scout Scape', speciality: 'Unique architectural properties', location: 'Western Cape' },
        { name: 'Gauteng Film Commission', speciality: 'Permits and public locations', location: 'Gauteng' },
    ],
    'Green Screen': [
        { name: 'Pixel Perfect VFX', speciality: 'Full-service virtual production', location: 'Johannesburg' },
        { name: 'The Green Room CT', speciality: 'Dry-hire green screen studios', location: 'Cape Town' },
    ],
    'Animation': [
        { name: 'Animate Africa', speciality: '2D & 3D character animation', location: 'Remote / Johannesburg' },
        { name: 'Motion Masters Co.', speciality: 'Motion graphics and explainers', location: 'Remote / National' },
    ]
};

const Stage7Location: React.FC<Stage7Props> = ({ moveToNextStage }) => {
    const [selectedEnv, setSelectedEnv] = useState<Environment | null>(null);

    return (
        <div>
            <h2 className="text-2xl font-bold mb-2">Location Management</h2>
            <p className="text-dark-text-secondary mb-6">Choose your filming environment and explore potential service providers.</p>

            <h3 className="text-lg font-bold text-white mb-4">1. Choose Environment Type</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.keys(PROVIDERS).map(env => (
                    <button key={env} onClick={() => setSelectedEnv(env as Environment)}
                        className={`p-6 rounded-lg text-center font-semibold transition-all duration-200 border-2 ${selectedEnv === env ? 'bg-brand-primary border-brand-primary text-white' : 'bg-dark-card border-dark-border hover:border-brand-accent'}`}
                    >
                        {env}
                    </button>
                ))}
            </div>

            {selectedEnv && (
                 <div className="mt-8 animate-fade-in">
                    <h3 className="text-lg font-bold text-white mb-4">2. Suggested Providers in South Africa (<span className="text-brand-accent">{selectedEnv}</span>)</h3>
                    <Card>
                         <ul className="divide-y divide-dark-border">
                            {PROVIDERS[selectedEnv].map(provider => (
                                <li key={provider.name} className="py-3 flex justify-between items-center">
                                    <div>
                                        <p className="font-semibold text-white">{provider.name}</p>
                                        <p className="text-sm text-dark-text-secondary">{provider.speciality}</p>
                                    </div>
                                    <span className="text-xs bg-dark-bg text-dark-text-secondary px-2 py-1 rounded-full">{provider.location}</span>
                                </li>
                            ))}
                        </ul>
                    </Card>
                </div>
            )}


            <div className="mt-8 flex justify-end">
                <Button onClick={moveToNextStage} disabled={!selectedEnv}>
                    Next: Filming & QC
                </Button>
            </div>
        </div>
    );
};

export default Stage7Location;
