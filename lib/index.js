//#region src/index.ts
/**
* Host entry for `dsh-theme-awwwards`.
* The theme, WebGL 2 shader lighting engine, floating glass dock, liquid glass
* sidebar indicator, and interactive Bento Dashboard all run in the browser
* half (`./client`).
*
* @module dsh-theme-awwwards
*/
/** Plugin name used by Cordis Loader metadata. */
const name = "theme-awwwards";
/** No-op host entry so the active bundle serves its `./client` module. */
function apply() {}

//#endregion
export { apply, name };