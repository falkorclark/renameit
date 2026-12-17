#!/usr/bin/env node

import RenameIt, { RenameItOptions } from '../renameit';
import { RenameItYargs } from '../renameitcommand';
import colors from 'colors';
import { hideBin } from 'yargs/helpers';
import yargs from 'yargs';
import { version } from '../../package.json';

interface Options extends RenameItOptions
{
  tests: string[],
}

type TestFunc = (options:Options) => Promise<void>;

async function main()
{
  const tests:Record<string, TestFunc> = {
    suffixToUpper: suffixToUpper,
    nameToUpper: nameToUpper,
    fullToUpper: fullToUpper,
    regexReplace: regexReplace,
  };

  const args = yargs(hideBin(process.argv))
    .parserConfiguration({
      'duplicate-arguments-array': false,
      'strip-aliased': true,
      'strip-dashed': true,
    })
    .help('help', 'show help and exit')
    .version('version', 'show version and exit', version)
    .alias({ help: ['h', '?'] })
    .options({
      ...RenameItYargs,
      tests: {
        alias: ['t'],
        describe: 'list of tests to include',
        type: 'array',
        choices: Object.keys(tests),
        default: Object.keys(tests),
      },
    })
    .parse() as unknown as Options;

  try
  {
    args.dryRun = true;
    args.paths = ['./src/**/*.ts'];

    for (const test of args.tests)
    {
      console.group(colors.magenta('Testing:'), test);
      await tests[test](args);
      console.groupEnd();
      // same test but with git enabled
      console.group(colors.magenta('Testing:'), test + ' (with --git)');
      await tests[test]({...args, git: true});
      console.groupEnd();
    }
  }
  catch(e:any) 
  { 
    console.error(colors.red(e.stack));
    process.exit(1);
  }
}

/**
 * Tests upper suffix in src
 * @param args the cli arguments
 */
async function suffixToUpper(args:Options)
{
  await RenameIt.renameIt({...args, upper: true, suffix: true});
}

/**
 * Tests upper name in src
 * @param args the cli arguments
 */
async function nameToUpper(args:Options)
{
  await RenameIt.renameIt({...args, upper: true, name: true});
}

/**
 * Tests upper name in src
 * @param args the cli arguments
 */
async function fullToUpper(args:Options)
{
  await RenameIt.renameIt({...args, upper: true});
}

/**
 * Replaces all .ts extensions with .js in src
 * @param args the cli arguments
 */
async function regexReplace(args:Options)
{
  await RenameIt.renameIt({...args, match: /\.ts/, replace: '.js'});
}

main();
