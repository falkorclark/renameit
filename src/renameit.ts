
import { version, name } from '../package.json';
import { RenameItOptions, DefaultOptions } from './renameitoptions';
import colors from 'colors';
import fs from 'fs-extra';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { stringToRegex } from './utils';
import { glob } from 'node:fs/promises';

export * from './renameitoptions';

export default class RenameIt
{
  /**
   * The version of Markugen
   */
  public static readonly version:string = version;
  /**
   * The name of Markugen
   */
  public static readonly name:string = name.replace('@neverending/', '');
  /**
   * Options passed to {@link RenameIt}
   */
  private _options:Required<RenameItOptions> = {...DefaultOptions};
  /**
   * Compiled regular expression if given one
   */
  private _regex?:RegExp = undefined;

  public constructor(options?:RenameItOptions)
  {
    if (options) this.options = options;
  }

  /**
   * @returns the current configuration options
   */
  private get options() { return this._options; }
  /**
   * Sets the configuration options
   */
  private set options(options:RenameItOptions)
  {
    // reset options
    this._options = {...DefaultOptions};
    // set the options that were given
    for (const [key, value] of Object.entries(options)) 
      (this._options as any)[key] = value;

    // update option for dry run
    if (this._options.dryRun)
    {
      this._options.quiet = false;
      this._options.verbose = true;
    }
    // update the regular expression
    if (this._options.match) this._regex = stringToRegex(this._options.match.toString());
    else this._regex = undefined;

    // enable/disable console colors
    if (this.options.color) colors.enable();
    else colors.disable();
  }

  /**
   * Performs the renaming with the current {@link RenameItOptions}
   */
  public async rename()
  {
    for await (const entry of glob(this.options.paths, { exclude: this.options.exclude, withFileTypes: true }))
      if (entry.isFile()) 
        this.renameFile(path.join(entry.parentPath, entry.name).replaceAll('\\', '/'));
  }
  /**
   * Static version of {@link rename}
   */
  public static async renameIt(options?:RenameItOptions)
  {
    await new RenameIt(options).rename();
  }

  /**
   * Renames the given file based on the given options
   * @param file the path to the file
   */
  private renameFile(file:string)
  {
    const parts = path.parse(file);
    // holds the new file name
    let newName = parts.base;

    // the entire name is to be modified
    if (this.options.suffix == this.options.name) newName = this.modify(newName);
    // handle the name
    else if (this.options.name) newName = this.modify(parts.name) + parts.ext;
    // handle the extension
    else if (this.options.suffix) newName = parts.name + this.modify(parts.ext);

    // set to full path
    newName = path.join(parts.dir, newName).replaceAll('\\', '/');

    // check for a difference
    const diff = newName != file;
    // print the verbose message
    if (this.options.verbose)
    {
      console.log('%s %s[%s] %s',
        diff ? colors.green('Rename:') : colors.green('No Change:'),
        this.options.git ? 'git mv ' : '',
        colors.yellow(file),
        diff ? `-> [${colors.yellow(newName)}]` : '',
      );
    }

    // execute the rename
    if (diff && !this.options.dryRun)
    {
      if (this.options.git)
      {
        const result = spawnSync(
          'git', ['mv', file, newName],
          {encoding:'utf8'}
        );
        if (result.stdout) console.log(result.stdout);
        if (result.stderr) console.error(result.stderr);
      }
      else fs.renameSync(file, newName);
    }
  }

  private modify(file:string):string
  {
    // check for a match
    if (this._regex && this.options.replace !== undefined)
    {
      if (this._regex.global) return file.replaceAll(this._regex, this.options.replace);
      return file.replace(this._regex, this.options.replace);
    }
    else if (this.options.lower) return file.toLowerCase();
    else if (this.options.upper) return file.toUpperCase();
    return file;
  }
}