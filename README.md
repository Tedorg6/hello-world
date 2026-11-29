# hello-world

This repo includes [VoiceStudio](https://github.com/debpalash/VoiceStudio), an open-source,
fully local voice cloning and text-to-speech app, as a git submodule in `VoiceStudio/`.

## Get the code

```sh
git clone --recurse-submodules https://github.com/tedorg6/hello-world.git
# or, if you already cloned without it:
git submodule update --init
```

Update VoiceStudio to its latest version:

```sh
git submodule update --remote VoiceStudio
```

## Install the VoiceStudio app

VoiceStudio runs on your own computer. The easiest way to get it is a ready-made installer from the
[latest release](https://github.com/debpalash/VoiceStudio/releases/latest):

- **macOS:** `brew install --cask debpalash/tap/voicestudio`, or download the DMG
- **Windows:** download the installer from the release page
- **Linux:** the `.deb`, `sudo snap install voicestudio`, or AppImage from the release page
- **Android / iOS:** see the release page

Full instructions: [VoiceStudio README](https://github.com/debpalash/VoiceStudio#platforms).
It works without a GPU, just more slowly.

## License

VoiceStudio is licensed under the GNU AGPL-3.0; see `VoiceStudio/LICENSE`.
