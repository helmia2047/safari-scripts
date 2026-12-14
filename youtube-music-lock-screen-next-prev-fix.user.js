// ==UserScript==
// @name         YouTube Music Lock Screen Next/Prev Fix
// @match        *://music.youtube.com/*
// @run-at       document-end
// ==/UserScript==

(function() {
    if (location.hostname !== 'music.youtube.com') return;

    if ('mediaSession' in navigator) {
        const origSetHandler = navigator.mediaSession.setActionHandler.bind(navigator.mediaSession);
        navigator.mediaSession.setActionHandler = function(action, handler) {
            if (action === 'seekbackward' || action === 'seekforward') {
                return origSetHandler(action, null);
            }
            return origSetHandler(action, handler);
        };

        setInterval(() => {
            origSetHandler('seekbackward', null);
            origSetHandler('seekforward', null);
            origSetHandler('previoustrack', () => {
                document.querySelector('.previous-button')?.click();
            });
            origSetHandler('nexttrack', () => {
                document.querySelector('.next-button')?.click();
            });
        }, 3000);
    }
})();
```[span_0](start_span)[span_0](end_span)
