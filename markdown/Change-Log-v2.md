# Change Log v2.x.x
This page will be updated with changes to RenameIt upon each new release.

## v2.0.0
This is a major release due to the changes in input arguments and the addition of options other
than just to upper and to lower case. The following is a list of the new options:

* `<paths>`: this is now a required positional argument that takes a list of glob patterns to 
  search for files
* `--match`: although not a new option, it now takes a regular expression or string to search for
  in the file name and replaces it with the value given to the `--replace` argument
* `--replace`: when used in conjunction with `--match`, the value given here will replace the 
  matched values in the file name (replacement patterns in the form `$1`, `$2`, and `$<name>` are
  also supported)
* `--exclude`: although not new, it now takes a list of files or glob patterns to exclude

The following options were removed:

* `--path`: this argument was removed in favor of the required positional argument `<paths>`
* `--recurse`: this argument was removed since recursion can be done via the glob patterns in the
  `--match` argument (i.e. `./**/*.ts`)
