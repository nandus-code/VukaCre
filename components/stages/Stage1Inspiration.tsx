import React, { useState, useContext, useCallback } from 'react';
import { getInspirationForGenre } from '../../services/geminiService';
import { Inspiration, ProjectContextType } from '../../types';
import { ProjectContext } from '../../App';
import Button from '../common/Button';
import Card from '../common/Card';

interface Stage1Props {
    moveToNextStage: () => void;
}

const GENRES = [
    "Drama/Soap",
    "Crime/Thriller",
    "Romance",
    "Comedy",
    "Reality TV",
    "Historical",
    "Action/Adventure",
    "Horror/Supernatural",
    "Actuality/talkshow/lifestyle"
];

const InspirationCard: React.FC<{ inspiration: Inspiration; isSelected: boolean; onSelect: () => void; }> = ({ inspiration, isSelected, onSelect }) => (
    <button
        onClick={onSelect}
        className={`w-full text-left rounded-xl border-2 transition-all duration-200 ${isSelected ? 'border-brand-primary ring-2 ring-brand-primary/50' : 'border-dark-border hover:border-brand-accent'}`}
    >
        <Card className={`h-full transition-colors ${isSelected ? 'bg-dark-border' : 'bg-dark-card'}`}>
            <h4 className="font-bold text-white">{inspiration.title}</h4>
            <p className="text-sm text-dark-text-secondary mt-1 mb-3">{inspiration.logline}</p>
            <p className="text-xs font-semibold text-dark-text-secondary mb-1">HOOK:</p>
            <p className="text-xs italic text-dark-text-secondary mb-3">"{inspiration.potential_hook}"</p>
            <div className="flex flex-wrap gap-2">
                {inspiration.themes.map(theme => (
                    <span key={theme} className="text-xs bg-dark-bg text-dark-text-secondary px-2 py-1 rounded-full">
                        {theme}
                    </span>
                ))}
            </div>
        </Card>
    </button>
);

const Stage1Inspiration: React.FC<Stage1Props> = ({ moveToNextStage }) => {
    const { project, setProject } = useContext(ProjectContext) as ProjectContextType;
    const [selectedGenre, setSelectedGenre] = useState<string | null>(project.genre || null);
    const [inspirations, setInspirations] = useState<Inspiration[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedConceptTitle, setSelectedConceptTitle] = useState<string | null>(null);

    const handleSelectGenre = useCallback(async (genre: string) => {
        setSelectedGenre(genre);
        setProject(prev => ({ ...prev, genre, title: '', logline: '' }));
        setSelectedConceptTitle(null);
        setIsLoading(true);
        setError(null);
        setInspirations([]);
        try {
            const fetchedInspirations = await getInspirationForGenre(genre);
            setInspirations(fetchedInspirations);
        } catch (err) {
            setError(`Could not fetch inspiration for ${genre}. Please try again later.`);
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [setProject]);

    const handleSelectConcept = (inspiration: Inspiration | 'none') => {
        if (inspiration === 'none') {
            setSelectedConceptTitle('none');
            setProject(prev => ({ ...prev, title: '', logline: '' }));
        } else {
            setSelectedConceptTitle(inspiration.title);
            setProject(prev => ({ ...prev, title: inspiration.title, logline: inspiration.logline }));
        }
    };


    return (
        <div>
            <h2 className="text-2xl font-bold mb-2">Content Inspiration & Discovery</h2>
            <p className="text-dark-text-secondary mb-6">Choose a genre, then get AI-powered inspiration to spark your creativity.</p>

            <div className="mb-8">
                <h3 className="text-lg font-bold text-white mb-4">1. Choose a Genre</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {GENRES.map(genre => (
                        <button
                            key={genre}
                            onClick={() => handleSelectGenre(genre)}
                            className={`p-4 rounded-lg text-center font-semibold transition-all duration-200 border-2 ${
                                selectedGenre === genre
                                    ? 'bg-brand-primary border-brand-primary text-white'
                                    : 'bg-dark-card border-dark-border hover:border-brand-accent'
                            }`}
                        >
                            {genre}
                        </button>
                    ))}
                </div>
            </div>

            {selectedGenre && (
                <div>
                    <h3 className="text-lg font-bold text-white mb-4">2. Get Inspired: <span className="text-brand-accent">{selectedGenre}</span> Concepts</h3>
                    {isLoading && (
                        <div className="flex justify-center items-center h-48">
                            <div className="text-center">
                                <svg className="animate-spin mx-auto h-10 w-10 text-brand-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                <p className="mt-2 text-dark-text-secondary">Generating inspiration...</p>
                            </div>
                        </div>
                    )}
                    {error && <Card className="border-red-500 text-red-400"><p>{error}</p></Card>}
                    {!isLoading && !error && inspirations.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
                            {inspirations.map((inspiration, index) => (
                                <InspirationCard
                                    key={index}
                                    inspiration={inspiration}
                                    isSelected={selectedConceptTitle === inspiration.title}
                                    onSelect={() => handleSelectConcept(inspiration)}
                                />
                            ))}
                            <button onClick={() => handleSelectConcept('none')} className={`w-full text-left rounded-xl border-2 transition-all duration-200 ${selectedConceptTitle === 'none' ? 'border-brand-primary ring-2 ring-brand-primary/50' : 'border-dark-border hover:border-brand-accent'}`}>
                                <Card className={`h-full flex flex-col items-center justify-center transition-colors ${selectedConceptTitle === 'none' ? 'bg-dark-border' : 'bg-dark-card'}`}>
                                    <h4 className="font-bold text-white">None of these</h4>
                                    <p className="text-sm text-dark-text-secondary mt-1">I have my own idea.</p>
                                </Card>
                            </button>
                        </div>
                    )}
                </div>
            )}

            <div className="mt-8 flex justify-end">
                <Button onClick={moveToNextStage} disabled={!selectedConceptTitle}>
                    Next: Develop Idea
                </Button>
            </div>
        </div>
    );
};

export default Stage1Inspiration;