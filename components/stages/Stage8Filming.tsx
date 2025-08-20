
import React, { useState } from 'react';
import Button from '../common/Button';
import Card from '../common/Card';

interface Stage8Props {
    moveToNextStage: () => void;
}

const Stage8Filming: React.FC<Stage8Props> = ({ moveToNextStage }) => {
    const [setup, setSetup] = useState<'mobile' | 'dslr' | null>(null);

    const mobileAdvice = (
        <div className="space-y-4 text-sm">
            <h4 className="font-bold text-white">Settings:</h4>
            <ul className="list-disc pl-5 text-dark-text-secondary space-y-1">
                <li><span className="font-semibold text-dark-text">Resolution & Framerate:</span> Shoot in 4K at 24fps or 30fps for the highest quality.</li>
                <li><span className="font-semibold text-dark-text">Lock Focus & Exposure:</span> Tap and hold on your subject to lock AE/AF Lock. This prevents the camera from distractingly hunting for focus or changing brightness mid-shot.</li>
                <li><span className="font-semibold text-dark-text">Grid Lines:</span> Turn on your camera's grid to help with composition and keeping your horizon level.</li>
            </ul>
             <h4 className="font-bold text-white mt-4">Lighting:</h4>
             <ul className="list-disc pl-5 text-dark-text-secondary space-y-1">
                <li><span className="font-semibold text-dark-text">Use Natural Light:</span> Position actors near a window for soft, flattering light. Avoid direct, harsh sunlight.</li>
                <li><span className="font-semibold text-dark-text">Simple LED Panels:</span> A small, affordable LED light can be used to fill in shadows or act as a key light in darker environments.</li>
            </ul>
             <h4 className="font-bold text-white mt-4">Audio:</h4>
             <ul className="list-disc pl-5 text-dark-text-secondary space-y-1">
                <li><span className="font-semibold text-dark-text">External Mic is Crucial:</span> The internal phone mic is poor. Use a lavalier (lav) mic that plugs into your phone for clear dialogue.</li>
                <li><span className="font-semibold text-dark-text">Find Quiet Locations:</span> Minimize background noise like traffic, air conditioning, or refrigerators.</li>
            </ul>
        </div>
    );

     const dslrAdvice = (
        <div className="space-y-4 text-sm">
            <h4 className="font-bold text-white">Lenses & Settings:</h4>
            <ul className="list-disc pl-5 text-dark-text-secondary space-y-1">
                <li><span className="font-semibold text-dark-text">Prime Lenses:</span> A 24mm, 35mm, or 50mm prime lens will give you a sharp, cinematic look with a shallow depth of field (blurry background).</li>
                <li><span className="font-semibold text-dark-text">Manual Mode:</span> Control your settings manually. Set shutter speed to double your frame rate (e.g., 1/50 for 24fps). Adjust aperture (f-stop) for depth of field and ISO for brightness.</li>
                 <li><span className="font-semibold text-dark-text">Picture Profile:</span> Shoot in a flat or Log profile if your camera has one. This captures more dynamic range and gives you more flexibility when color grading in post-production.</li>
            </ul>
             <h4 className="font-bold text-white mt-4">Vertical Framing:</h4>
             <ul className="list-disc pl-5 text-dark-text-secondary space-y-1">
                <li><span className="font-semibold text-dark-text">L-Bracket:</span> Use an L-bracket on your tripod to easily mount your camera vertically.</li>
                <li><span className="font-semibold text-dark-text">Composition:</span> Vertical video emphasizes people. Use close-ups and medium shots. Ensure there is enough headroom but not too much empty space.</li>
            </ul>
             <h4 className="font-bold text-white mt-4">Audio:</h4>
             <ul className="list-disc pl-5 text-dark-text-secondary space-y-1">
                <li><span className="font-semibold text-dark-text">Dedicated Recorder:</span> Use an external audio recorder (like a Zoom H4n) with a boom mic or lav mics for professional-quality sound.</li>
                <li><span className="font-semibold text-dark-text">Monitor Your Audio:</span> Always wear headphones to listen for issues like wind noise, clipping, or interference while recording.</li>
            </ul>
        </div>
    );

    return (
        <div>
            <h2 className="text-2xl font-bold mb-2">Filming & Quality Control</h2>
            <p className="text-dark-text-secondary mb-6">Get tailored advice to shoot high-quality vertical drama for short-form platforms.</p>
            
            <h3 className="text-lg font-bold text-white mb-4">1. Choose Your Primary Camera Setup</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button onClick={() => setSetup('mobile')} className={`p-6 rounded-lg text-left transition-all duration-200 border-2 ${setup === 'mobile' ? 'bg-brand-primary border-brand-primary' : 'bg-dark-card border-dark-border hover:border-brand-accent'}`}>
                    <h4 className="font-bold text-white text-lg">Mobile Phone</h4>
                    <p className={`mt-1 text-sm ${setup === 'mobile' ? 'text-white' : 'text-dark-text-secondary'}`}>For creators focused on speed, flexibility, and a lower budget.</p>
                </button>
                 <button onClick={() => setSetup('dslr')} className={`p-6 rounded-lg text-left transition-all duration-200 border-2 ${setup === 'dslr' ? 'bg-brand-primary border-brand-primary' : 'bg-dark-card border-dark-border hover:border-brand-accent'}`}>
                    <h4 className="font-bold text-white text-lg">DSLR / Mirrorless</h4>
                     <p className={`mt-1 text-sm ${setup === 'dslr' ? 'text-white' : 'text-dark-text-secondary'}`}>For creators aiming for a more cinematic, high-production-value look.</p>
                </button>
            </div>
            
            {setup && (
                <div className="mt-8 animate-fade-in">
                    <h3 className="text-lg font-bold text-white mb-4">2. Best Practices for <span className="text-brand-accent">{setup === 'mobile' ? 'Mobile Filming' : 'DSLR Filming'}</span></h3>
                    <Card>
                        {setup === 'mobile' ? mobileAdvice : dslrAdvice}
                    </Card>
                </div>
            )}

            <div className="mt-8 flex justify-end">
                <Button onClick={moveToNextStage} disabled={!setup}>
                    Next: Post-Production
                </Button>
            </div>
        </div>
    );
};

export default Stage8Filming;
