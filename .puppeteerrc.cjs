// Security baseline from the Chrome stable release of 2026-12-17.
// Keep Windows and CI on the same project-managed browser; do not fall back
// to a workstation's independently updated Chrome installation.
module.exports = {
    chrome: { version: '159.0.8154.112' },
    'chrome-headless-shell': { skipDownload: true }
};
