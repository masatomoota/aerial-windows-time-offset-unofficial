<p align="center">
    <img alt="" src="/images/surface_preview.gif" />
</p>
<p align="center">
  <strong>Language:</strong>
  <a href="./README.md">English</a> |
  <a href="./README.ja.md">日本語</a>
</p>
<p align="center">
    <img alt="Platform Windows" src="https://img.shields.io/badge/platform-Windows-blue?style=flat-square" />
    <img alt="Fork type" src="https://img.shields.io/badge/fork-unofficial-orange?style=flat-square" />
</p>

# Aerial for Windows Time Offset (Unofficial)

This repository is an unofficial fork of [OrangeJedi/Aerial](https://github.com/OrangeJedi/Aerial), a Windows screen saver that mimics Apple's Apple TV screen saver.

This fork adds personal customizations, including support for applying a custom time display offset.

## Fork Notice
- Upstream project: [OrangeJedi/Aerial](https://github.com/OrangeJedi/Aerial)
- This is not the official upstream release.
- Compatibility, behavior, and release cadence may differ from upstream.
- For upstream features and official support, use the original project.

See [NOTICE.md](./NOTICE.md) for attribution and license notes for this fork.
See [FORK_PUBLISHING.md](./FORK_PUBLISHING.md) for publishing checklist and naming guidance.

## Installing
Download the latest fork release from this repository's Releases page and run the installer.

Be sure to configure system screen/sleep settings and disable other screensavers as needed.

## Features
- Apple TV-style aerial video screensaver on Windows.
- Overlay information such as time/date, location, and sunrise/sunset.
- Optional local video playback and cached offline playback.
- Fork customization: configurable time display offset.

For the broader upstream feature set and history:
- Features and to-do: <https://github.com/OrangeJedi/Aerial/wiki/Features-&-To-Do-List>
- Version history: <https://github.com/OrangeJedi/Aerial/wiki/Version-History>
- Video list: <https://docs.google.com/spreadsheets/d/1bboTohF06r-fafrImTExAPqM9m6h2m2lgJyAkQuYVJI/edit#gid=1684411812>

## Contributing
This fork is maintained primarily for personal use. Issues and pull requests are welcome, but upstream compatibility is not guaranteed.

If your request is not fork-specific, consider opening an issue in the upstream repository as well.

## License
This fork is distributed under the same MIT license as upstream.

Copyright notice and MIT terms from upstream are preserved in [LICENSE](./LICENSE).


## Additional Apple TV aerials

The bundled catalogue adds 25 US and India clips and 16 Peru clips from Apple's
TVIdleScreen feeds (2026-12-13). Select them in video settings on existing installs.
Peru requires HEVC playback and uses 1080p HEVC even at the H.264 setting.
Video files are fetched directly from Apple.

## tvOS 27.3

The Videos type selector now lists every genre in the bundled catalogue, including **TV & Movies** (Ted Lasso, Foundation and Prehistoric Planet: Ice Age). The three new clips use HEVC, including on the 1080p AVC fallback path.
