/**
 * A parsed semver string.
 * @see {@link https://semver.org}
 */
export declare class Semver {
  /**
   * 
   * @param str the semver string
   * @throws {TypeError}
   * @see {@link https://semver.org}
   */
  constructor(str: string);

  /** The major identifier */
  get major(): number;

  /** The minor identifier */
  get minor(): number;

  /** The patch identifier */
  get patch(): number;
  
  /** Pre-release identifiers */
  get prerelease(): string[] | null;
  
  /** Build identifiers */
  get build(): string[] | null;

  equals(other: unknown): boolean;
  toString(): string;
}

/** 
 * Tagged template parser for semvers.
 * @example Parsing and reading properties of a semver.
 * ```javascript
 * const version = semver`3.7.9-pre.1+revision.15723`;
 * version.major; // 3
 * version.minor; // 7
 * version.patch; // 9
 * version.prelease.join('.'); // "pre.1"
 * version.build.join('.'); // "revision.15723"
 * ```
 * @see {@link https://semver.org/}
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals | Template literals (Template strings)}
 */
export declare function semver(strings: string[], ...values: unknown[]): Semver | null;
