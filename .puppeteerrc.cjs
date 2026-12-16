// Security baseline from the Chrome stable release of 2026-12-15.
// Keep Windows and CI on the same project-managed browser; do not fall back
// to a workstation's independently updated Chrome installation.
module.exports = {
    chrome: { version: '159.0.8154.107' },
    'chrome-headless-shell': { skipDownload: true }
};
