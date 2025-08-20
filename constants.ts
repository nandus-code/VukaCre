
import { WorkflowStage, Stage } from './types';

export const WORKFLOW_STAGES: Stage[] = [
    { id: WorkflowStage.INSPIRATION, title: "Content Inspiration", description: "Discover trending content opportunities." },
    { id: WorkflowStage.IDEA_DEVELOPMENT, title: "Idea Development", description: "Structure and validate your ideas." },
    { id: WorkflowStage.STORY_DEVELOPMENT, title: "Story Development", description: "Build compelling narratives." },
    { id: WorkflowStage.SEASON_PLANNING, title: "Season Planning", description: "Scale your pilot into a full season." },
    { id: WorkflowStage.PRODUCTION_MANAGEMENT, title: "Production Mgmt", description: "Organize your production plan." },
    { id: WorkflowStage.CASTING, title: "Casting & Talent", description: "Find and manage actors easily." },
    { id: WorkflowStage.LOCATION, title: "Location Management", description: "Secure filming environments." },
    { id: WorkflowStage.FILMING, title: "Filming & QC", description: "Maintain professional quality." },
    { id: WorkflowStage.POST_PRODUCTION, title: "Post-Production", description: "Polish your content effectively." },
    { id: WorkflowStage.DISTRIBUTION, title: "Distribution", description: "Reach audiences and generate revenue." }
];
