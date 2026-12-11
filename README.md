# semver

A [semver](https://semver.org/) parser.

## How to use

From a JavaScript runtime (in-browser or off-browser):

```javascript
import {semver} from 'https://cdn.jsdelivr.net/gh/doga/semver@1.0.0/dist/mod.min.mjs';
const version = semver`3.7.9-pre.1+revision.15723`;
version.major;              // 3
version.minor;              // 7
version.patch;              // 9
version.prerelease.join('.'); // "pre.1"
version.build.join('.');    // "revision.15723"
```

From an off-browser TypeScript runtime such as Deno:

```typescript
import {semver, Semver} from 'jsr:@arma/semver@1.0.0';
const 
version  : Semver | null      = semver`3.7.9-pre.1+revision.15723`,
major    : number | undefined = version?.major,               // 3
minor    : number | undefined = version?.minor,               // 7
patch    : number | undefined = version?.patch,               // 9
prelease : string | undefined = version?.prerelease?.join('.'), // "pre.1"
build    : string | undefined = version?.build?.join('.');    // "revision.15723"
```

∎
