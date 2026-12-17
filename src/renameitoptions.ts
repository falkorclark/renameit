
/**
 * RenameIt configuration options
 */
export interface RenameItOptions
{
  /**
   * files or glob patterns to rename
   */
  paths:string[],
  /**
   * files or glob patterns to exclude
   */
  exclude:string[],
  /**
   * regular expression or string to find in the file name
   */
  match?:string|RegExp,
  /**
   * regular expression or string to replace the match with
   */
  replace?:string,
  /**
   * if true, matches will be done on the suffix only
   */
  suffix?:boolean,
  /**
   * if true, matches will be done on the basename only
   */
  name?:boolean,
  /**
   * if true, matches will be converted to lower-case
   */
  lower?:boolean,
  /**
   * if true, matches will be converted to upper-case
   */
  upper?:boolean,
  /**
   * if true, performs rename using git command
   */
  git?:boolean,
  /**
   * If true, console output will be colored, else it will not
   */
  color?:boolean,
  /**
   * If true, RenameIt will print all renames
   */
  verbose?:boolean,
  /**
   * If true, RenameIt will silence its output
   */
  quiet?:boolean,
  /**
   * Does not rename, only prints what will be renamed, implies --verbose
   */
  dryRun?:boolean,
  /**
   * Used internally to tell RenameIt if it was executed from the cli or not
   */
  cli?:boolean,
}

/**
 * Default options and their values
 */
export const DefaultOptions:Required<RenameItOptions> = {
  paths: [],
  exclude: [],
  match: '',
  replace: '',
  suffix: false,
  name: false,
  lower: false,
  upper: false,
  git: false,
  color: true,
  verbose: false,
  quiet: false,
  dryRun: false,
  cli: false,
};