// src/cli.ts

import { Command } from 'commander';
import { executeCommand } from './commands';

const program = new Command();

program
  .version('1.0.0')
  .description('CLI for Superpowers methodology');

program
  .command('run <task>')
  .description('Execute a specific task within the Superpowers framework')
  .action((task) => {
    executeCommand(task);
  });

program
  .command('help')
  .description('Display help information')
  .action(() => {
    program.outputHelp();
  });

program.parse(process.argv);