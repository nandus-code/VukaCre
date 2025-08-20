
import { Dispatch, SetStateAction } from 'react';

export enum WorkflowStage {
    INSPIRATION = 'INSPIRATION',
    IDEA_DEVELOPMENT = 'IDEA_DEVELOPMENT',
    STORY_DEVELOPMENT = 'STORY_DEVELOPMENT',
    SEASON_PLANNING = 'SEASON_PLANNING',
    PRODUCTION_MANAGEMENT = 'PRODUCTION_MANAGEMENT',
    CASTING = 'CASTING',
    LOCATION = 'LOCATION',
    FILMING = 'FILMING',
    POST_PRODUCTION = 'POST_PRODUCTION',
    DISTRIBUTION = 'DISTRIBUTION',
}

export interface Stage {
    id: WorkflowStage;
    title: string;
    description: string;
}

export interface Script {
    episode: number;
    title: string;
    logline: string;
    scenes: {
        scene_number: number;
        setting: string;
        description: string;
        dialogue: {
            character: string;
            line: string;
        }[];
    }[];
    cliffhanger: string;
}

export type EpisodeLength = '1 min' | '1-3 min' | '5 min';

export interface StoryboardPanel {
    panel_number: number;
    shot_type: string;
    description: string;
    camera_angle: string;
}

export interface Shot {
    shot_number: number;
    location: string;
    shot_type: string;
    description: string;
    equipment_needed: string[];
}

export interface CharacterProfile {
    name: string;
    description: string;
    key_traits: string[];
    audition_script: string;
}

export interface MarketingMaterials {
    tiktok_ideas: {
        idea: string;
        audio_suggestion: string;
    }[],
    instagram_captions: string[];
}

export interface Project {
    title: string;
    genre: string;
    logline: string;
    conceptScore: number | null;
    conceptFeedback: string;
    pitch: string;
    storyDetails: string;
    episodeLength: EpisodeLength;
    pilotScript: Script | null;
    seasonSize: 10 | 30 | 50 | 100;
    scripts: Script[];
    storyboards: { [episode: number]: StoryboardPanel[] };
    shotLists: { [episode: number]: Shot[] };
    characterProfiles: CharacterProfile[];
    marketingMaterials: MarketingMaterials | null;
}

export interface ProjectContextType {
    project: Project;
    setProject: Dispatch<SetStateAction<Project>>;
}

export interface Inspiration {
    title: string;
    logline: string;
    themes: string[];
    potential_hook: string;
}

export interface ConceptEvaluation {
    score: number;
    feedback: string;
    improvement_suggestions: string[];
}
