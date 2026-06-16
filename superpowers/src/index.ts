// src/index.ts

import { initializeSuperpowers } from './superpowers';

const main = async () => {
    try {
        await initializeSuperpowers();
        console.log('Superpowers framework initialized successfully.');
    } catch (error) {
        console.error('Error initializing Superpowers:', error);
    }
};

main();