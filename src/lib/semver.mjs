const semverRegex = /^(?<major>0|[1-9]\d*)\.(?<minor>0|[1-9]\d*)\.(?<patch>0|[1-9]\d*)(?:-(?<prerelease>(?:0|[1-9]\d*|\d*[a-zA-Z-][a-zA-Z0-9-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][a-zA-Z0-9-]*))*))?(?:\+(?<build>[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*))?$/

/**
 * Semantic version.
 * @see {@link https://semver.org}
 */
class Semver {
  #major = 0; #minor = 0; #patch = 0; #prerelease = []; #build = [];

  /**
   * 
   * @param {string} str the semver string
   * @throws {TypeError}
   * @see {@link https://semver.org}
   */
  constructor(str){
    try {
      const match = semverRegex.exec(str);
      if (match) {
        this.#major = parseInt(match.groups.major, 10);
        this.#minor = parseInt(match.groups.minor, 10);
        this.#patch = parseInt(match.groups.patch, 10);
        if (match.groups.prerelease) {
          this.#prerelease = match.groups.prerelease.split('.');
        }
        if (match.groups.build) {
          this.#build = match.groups.build.split('.');
        }
      }
    } catch (error) {
      throw new TypeError(`${error}`);
    }
  }

  /** 
   * The major identifier
   * @returns {number}
   */
  get major(){return this.#major;}

  /** 
   * The minor identifier
   * @returns {number}
   */
  get minor(){return this.#minor;}

  /** 
   * The patch identifier 
   * @returns {number}
   */
  get patch(){return this.#patch;}

  /** 
   * Pre-release identifiers 
   * @returns {string[]}
  */
  get prerelease(){return this.#prerelease;}

  /** 
   * Build identifiers 
   * @returns {string[]}
   */
  get build(){return this.#build;}

  /**
   * 
   * @param {*} other 
   * @returns {boolean}
   */
  equals(other){
    return (
      other instanceof Semver && 
      `${other}` === this.toString()
    );
  }

  /**
   * @returns {string}
   */
  toString(){
    let res = `${this.major}.${this.minor}.${this.patch}`;
    if (this.#prerelease.length > 0) {
      res += `-${this.#prerelease.join('.')}`;
    }
    if (this.#build.length > 0) {
      res += `+${this.#build.join('.')}`;
    }
    return res;
  }
}

export {Semver};
