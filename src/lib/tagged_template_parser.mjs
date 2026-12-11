import { Semver } from "./semver.mjs";

/** 
 * Tagged template parser for semvers.
 * @returns {(Semver|null)}
 * @see {@link https://semver.org/}
 **/
function semver(strings, ...values){
  // console.log(strings, values); 
  let res = strings[0], i=1; 
  for (const v of values){
    res+=`${v}${strings[i]}`;i++;
  }
  try {
    return new Semver(res);
  } catch (_error) {
    return null;
  }
}

export {semver};
