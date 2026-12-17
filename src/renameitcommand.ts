import yargs, { CommandModule, Argv, ArgumentsCamelCase, PositionalOptions } from 'yargs';
import { RenameItOptions } from './renameitoptions';
import RenameIt from './renameit';

/**
 * Defined yargs positional arguments for the CLI
 */
export const RenameItPositionals: Record<string, PositionalOptions> = {
  paths: {
    type: 'string',
    array: true,
    describe: 'files or glob patterns to rename',
    demandOption: true,
  },
};

/**
 * Defined yargs arguments for the CLI
 */
export const RenameItYargs: Record<string, yargs.Options> = {
  match: {
    alias: ['m'],
    type: 'string',
    describe: 'regular expression or string to find in the file name',
  },
  exclude: {
    alias: ['e', 'x'],
    type: 'string',
    describe: 'files or glob patterns to exclude',
  },
  replace: {
    alias: ['r'],
    type: 'string',
    describe: 'regular expression or string to replace the match with',
  },
  suffix: {
    alias: ['s'],
    type: 'boolean',
    describe: 'matches the suffix of the file only',
  },
  name: {
    alias: ['n'],
    type: 'boolean',
    describe: 'matches the name (no suffix) of the file only',
  },
  lower: {
    alias: ['l'],
    type: 'boolean',
    describe: 'convert matches to lower-case',
  },
  upper: {
    alias: ['u'],
    type: 'boolean',
    describe: 'convert matches to upper-case',
  },
  git: {
    alias: ['g'],
    type: 'boolean',
    describe: 'performs rename with `git mv` command',
  },
  color: {
    alias: ['c'],
    describe: 'console output will be colored',
    type: 'boolean',
    default: true,
  },
  verbose: {
    alias: ['v'],
    describe: 'prints all renaming to the console',
    type: 'boolean',
  },
  quiet: {
    alias: ['q'],
    describe: 'no output will be displayed',
    type: 'boolean',
  },
  'dry-run': {
    alias: ['d', 'dry'],
    describe: 'does not execute renaming, only prints what will happen, implies --verbose',
    type: 'boolean',
  },
};

/**
 * Command object for the CLI
 */
export default class RenameItCommand<U extends RenameItOptions> implements CommandModule<object, U> 
{
  public command = ['$0 <paths..>'];
  public describe = 'Batch renaming of files';

  public builder(args: Argv): Argv<U> 
  {
    args
      .positional('paths', RenameItPositionals.paths)
      .options(RenameItYargs)
      .conflicts('lower', 'upper')
      .conflicts('quiet', 'verbose')
      .implies('dry-run', 'verbose');
    return args as unknown as Argv<U>;
  }

  public async handler(args: ArgumentsCamelCase<U>)
  {
    try 
    {
      const renameit = new RenameIt({ ...args, cli: true });
      await renameit.rename();
    }
    catch (e: any)
    { 
      console.error(e);
      process.exit(1); 
    }
  }
}
