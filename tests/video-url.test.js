const test = require('node:test');
const assert = require('node:assert/strict');
const videos = require('../videos.json');
const videoUrl = require('../video-url');

test('Apple aerials have distinct IDs and a playable URL at every setting', () => {
    assert.equal(new Set(videos.map(v => v.id)).size, videos.length);
    assert.ok(videos.length >= 158);
    for (const {src} of videos) {
        for (const quality of ['H2641080p', 'H2651080p', 'H2654k']) {
            const url = videoUrl(src, quality);
            assert.equal(url, src[quality] || src.H2651080p);
            assert.equal(new URL(url).hostname, 'sylvan.apple.com');
        }
    }
});

test('Peru has no AVC and uses 1080p HEVC when AVC is requested', () => {
    const peru = videos.filter(v => v.src.H2651080p?.includes('/Peru_'));
    assert.equal(peru.length, 16);
    for (const {src} of peru) {
        assert.ok(!src.H2641080p);
        assert.equal(videoUrl(src, 'H2641080p'), src.H2651080p);
        assert.equal(videoUrl(src, 'H2654k'), src.H2654k);
    }
});

test('Apple TV & Movies has all three HEVC titles and is a separate selection', () => {
    const movies = videos.filter(v => v.type === 'tv_movies');
    assert.deepEqual(movies.map(v => v.name).sort(), ['Foundation', 'Prehistoric Planet: Ice Age', 'Ted Lasso']);
    for (const {src} of movies) {
        assert.ok(!src.H2641080p);
        assert.equal(videoUrl(src, 'H2641080p'), src.H2651080p);
        assert.match(videoUrl(src, 'H2654k'), /3840x2160/);
    }
});
