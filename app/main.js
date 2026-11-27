// NusaStat bootstrap — hash routing, nothing else.
// Views render from data.js; charts draw from the same data.

import { route } from "./views.js";

window.addEventListener("hashchange", route);
route();
