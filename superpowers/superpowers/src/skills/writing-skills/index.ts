// This file exports functions and classes related to the writing-skills, including methods for creating and managing skills.

export const createSkill = (name: string, description: string) => {
    return {
        name,
        description,
        createdAt: new Date(),
    };
};

export const listSkills = (skills: Array<{ name: string; description: string }>) => {
    return skills.map(skill => `${skill.name}: ${skill.description}`).join('\n');
};

export const updateSkill = (skills: Array<{ name: string; description: string }>, name: string, newDescription: string) => {
    const skill = skills.find(skill => skill.name === name);
    if (skill) {
        skill.description = newDescription;
    }
    return skills;
};

export const deleteSkill = (skills: Array<{ name: string; description: string }>, name: string) => {
    return skills.filter(skill => skill.name !== name);
};