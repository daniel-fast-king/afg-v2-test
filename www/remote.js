"use strict";
/* ---------- remote.js · OFF ----------
   The switches and signed scripts came from the Cloudflare Worker. Cloudflare is gone, so nothing is switched off and no remote
   script runs. These three names stay because router.js, tracker.js and others call them. */
window.afgOff=()=>false;
window.afgBlocked=()=>false;
window.afgRemotePull=()=>Promise.resolve();
