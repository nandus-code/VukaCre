
import React, { useContext } from 'react';
import { ProjectContext } from '../App';
import { ProjectContextType } from '../types';

const Header: React.FC = () => {
    const { project } = useContext(ProjectContext) as ProjectContextType;

    return (
        <header className="mb-8">
            <h1 className="text-3xl font-bold text-white">
                {project.title ? `Project: ${project.title}` : 'Create a New Project'}
            </h1>
            <p className="text-dark-text-secondary mt-1">
                {project.logline || 'Follow the steps to bring your vision to life.'}
            </p>
        </header>
    );
};

export default Header;
