// ==UserScript==
// @name binki-atlassian-jira-welcome-quiz-skip
// @version 1.0.0
// @homepageURL https://github.com/binki/binki-atlassian-jira-welcome-quiz-skip
// @match https://*.atlassian.net/jira/get-started*
// ==/UserScript==

// The document may have a continueUrl. We should probably also support that missing, but that might be unsafe.
const destination = new URL(document.URL).searchParams.get('continueUrl');
if (destination) window.location = destination;
