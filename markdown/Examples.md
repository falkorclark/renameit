# Examples
This section gives a few examples of using RenameIt within code as well as using
the command line interface (CLI). Each example is also executed on the command
line with the output shown from the command. The commands use the `--dry-run`
option to prevent actual renaming of the files because it is executed on the
files within the `src` directory of RenameIt.

## Modifiers
The following sections explain the use of some of the modifiers available when executing RenameIt
on a collection of files.

### File Parts
All of the examples shown can be modified to operate only on specific parts of the file name. The
file name consists of two parts: `name` and `suffix`. By default, the rename will operate on the
entire file name; however, you can specify which part to operate on via the `--name` and `--suffix`
options. If `--name` is given, the rename will operate on the file name only and not the 
suffix/extension. Alternatively, if `--suffix` is given, the rename will operate on the 
suffix/extension only and not the file name. 

### Git Files
If the files you wish to rename are already racked within a Git repository, RenameIt has the 
ability to execute the appropriate Git command (`git mv`) when doing the rename. To tell RenameIt
to use the Git command, simply pass the `--git` option when executing.

## Uppercase and Lowercase
The following example converts the entire file name to uppercase:

:::tabs

::tab[CLI]
```bash
renameit "./src/*" --upper
```

::tab[Code]
```ts
// import the library
import RenameIt from '@neverending/renameit';

// create the object and pass options
const batch = new RenameIt({
  paths: ['./src/*'],
  upper: true
});
// execute the renaming
await batch.rename();
```

::tab[Output]
```bash
markugen.exec npm start -s -- "./src/*" --upper --dry-run
```
:::

> [!NOTE]
> This example can easily be modified to convert to lowercase by using the `--lower` option in 
> place of the `--upper` option.

## Regular Expressions
Dynamic renaming can be accomplished by using the `--match` option in combination with the 
`--replace` option. Each of these options support the use of regular expressions. The expression
given to the `--match` option will look for a match in the file's name and replace that match with 
the value given to the `--replace` option. The following example matches the string `renameit`
and replaces it with the string `foo`:

:::tabs

::tab[CLI]
```bash
renameit "./src/*" --match "/renameit/" --replace "foo"
```

::tab[Code]
```ts
// import the library
import RenameIt from '@neverending/renameit';

// create the object and pass options
const batch = new RenameIt({
  paths: ['./src/*'],
  match: /renameit/,
  replace: 'foo'
});
// execute the renaming
await batch.rename();
```

::tab[Output]
```bash
markugen.exec npm start -s -- "./src/*" --match "/renameit/" --replace "foo" --dry-run
```
:::

> [!NOTE]
> The `--match` option must be given a global regular expression if you want all occurrences to
> be replaced (i.e. `/text/g`).

> [!NOTE]
> The `--replace` option supports the use of replacement patterns in the form `$1`, `$2`, and 
> `$<name>` that represent the capture groups within the given regular expression.
