export const STORAGE_KEY = "theme";

/** Runs in <head>, so a saved choice applies before the first paint. */
export const themeScript = `try{var t=localStorage.getItem("${STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;
