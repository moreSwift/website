---
title: "Swift Bundler 3.0: Ship Swift apps anywhere"
description: "Four years after 2.0, Swift Bundler can build and package Swift apps for macOS, iOS, tvOS, visionOS, Linux, Windows and Android; with native installers, and hot reloading on macOS/Linux."
date: 2026-11-30
tags: ["swift-bundler", "releases"]
author: "Rohan van Klinken"
image: "/images/blog/swift-bundler-3.0-poster.png"
---

Swift Bundler is a packaging tool for SwiftPM executables. It turns a SwiftPM project that you can run locally, into an app that you can ship users, regardless of the UI framework you choose to use.

3.0 is the biggest release since the project began. Swift Bundler now targets **macOS, iOS, tvOS, visionOS, Linux, Windows and Android**, without requiring any platform-specific configuration.

At the time of writing, 3.1.0 is the latest release. 3.0.0 and 3.1.0 were released in quick succession, with some features only getting enabled in 3.1.0 to avoid some pesky forwards compatibility issues regarding old development versions of the 3.0.0 CLI that some people still have installed.

## Installation

All releases from 3.0 onwards have prebuilt installers attached, making installation easier than ever. We also host installation scripts that people can use to install Swift Bundler with one command.

### macOS / Linux

```sh
curl -fsSL https://sbun.dev/install.sh | sh
```

### Windows

```pwsh
powershell -c "irm sbun.dev/install.ps1|iex"
```

## Quick start

Begin by creating an app from our SwiftCrossUI template and running it:

```sh
sbun create HelloWorld --template SwiftCrossUI
cd HelloWorld
sbun run
```

To test you app on an iOS or Android device, list available destinations and then select one:

```sh
sbun device ls
# Devices
# * ...: Rohan's iPhone (iOS)
# * ...: Rohan's Pixel 8a (Android)

# Run your app. Substring matching on device/simulator names is supported
sbun run --device "Pixel 8a"
```

Or on an iOS simulator/Android emulator:

```sh
sbun simulator ls
sbun run --simulator "iPhone 16"
sbun run --simulator "Pixel"
```

When you are ready to ship:

```sh
# Bundle for host platform
sbun bundle -c release
# or with a specific bundler (e.g. the Windows MSI bundler)
sbun bundle -c release --bundler windowsMSI

# Bundle for Android
sbun bundle -c release --platform android

# Bundle for iOS
sbun bundle -c release --platform iOS
```

## What’s new in 3.0

### Support for 6 new platforms

3.0 brings support for **iOS, tvOS, visionOS, Windows, Linux and Android**. It's now possible to build and ship native Swift apps to every major platform, with minimal configuration.

Swift Bundler now has bundlers for producing:

- `.app`s for Apple platforms (`darwinApp`)
- RPMs for Red Hat based Linux distributions (`linuxRPM`)
- AppImages for Linux (`linuxAppImage`)
- loose directories for Linux (`linuxGeneric`)
- MSIs for Windows (`windowsMSI`)
- loose directories for Windows (`windowsGeneric`)
- and APKs for Android (`androidAPK`)

### New CLI name: `sbun`

The canonical name for the Swift Bundler CLI is now `sbun`. The prebuilt installers all install an `sbun` alias. The existing `swift-bundler` spelling is still supported, but we encourage people to transition away from it. This change makes using Swift Bundler significantly more ergonomic.

### Easier installation

Each Swift Bundler release now comes with a set of prebuilt distributions and installers for macOS, Linux, and Windows. This significantly improves the installation experience, especially since Swift Bundler can take a while to build from source.

### Hot reloading on macOS and Linux

3.0.0 brings a new hot reloading system with support for macOS and Linux. This system requires a UI framework with support for Swift Bundler's hot reloading protocol. [SwiftCrossUI](https://swiftcrossui.dev) comes with support for that out of the box! See [SwiftCrossUI's hot reloading docs](https://docs.swiftcrossui.dev/documentation/swiftcrossui/hot-reloading) to get started.

### A powerful configuration system

Swift Bundler's configuration system is more powerful than it has ever been. `Bundler.toml` now supports:

- `config_version`, so an older CLI can tell you exactly which version it needs
- conditional overlays for platform-specific configuration
- Windows application manifest and WiX project customization
- Android permissions and SDK settings
- defining Java/Kotlin source directories for Android targets
- and much more.

A minimal config still only needs three app properties:

```toml
config_version = "3.1.0"

[apps.HelloWorld]
product = "HelloWorld"
identifier = "dev.example.HelloWorld"
version = "1.0.0"
```

And platform-specific overlays stay out of the way until needed:

```toml
[[apps.HelloWorld.overlays]]
condition = "platform(macOS)"
plist.NSHighResolutionCapable = true

[[apps.HelloWorld.overlays]]
condition = "platform(iOS)"
plist.UISupportedInterfaceOrientations = [
  "UIInterfaceOrientationPortrait"
]
```

You can even adopt new configuration features without bumping your `config_version` (particularly important for libraries):

```toml
[[apps.HelloWorld.overlays]]
required_config_version = "3.2.0"
some_new_config_property = "my_value"
```

### Library configuration

Libraries can now use `Bundler.toml` files to configure how Swift Bundler bundles apps that use their products. For example, libraries can use `Bundler.toml` to pull Java/Kotlin code into an app's build when targeting Android:

```toml
config_version = "3.1.0"

[targets.AndroidBackend]
android.kotlin_directory = "Kotlin"
```

### Device and simulator management

Along with iOS and Android bundling support, Swift Bundler 3.0 brings a unified set of commands for managing iOS/Android devices and simulators:

```sh
sbun device ls
sbun run --device "Rohan's iPhone"
sbun simulator ls
sbun run --simulator "iPhone 17"
sbun simulator boot "Pixel_8a"
```

### Xcode is still supported

If you still want to use Xcode as your IDE on macOS, you can:

```sh
sbun generate-xcode-support
open -a Xcode Package.swift
```

## In production

[Video Village](https://videovillage.com/)’s plugin manager ships on Linux as a SwiftCrossUI app bundled by Swift Bundler. We’re currently helping them replace their Electron-based Windows version with the SwiftCrossUI version. Many of 3.0’s features have been funded by Video Village (including the majority of our Linux and Windows bundling support).

Other apps built with Swift Bundler include [Delta Client](https://github.com/stackotter/delta-client), [ModularMTL](https://github.com/JezewskiG/ModularMTL), and [AutoDock](https://github.com/ghall89/AutoDock). If you have shipped something with it, let us know on Discord or in a GitHub issue; we would love to add it to the list.

## Known gaps

Most known gaps in Swift Bundler have been documented as [GitHub issues](https://github.com/moreSwift/swift-bundler/issues). Here are the important ones to consider when thinking about Swift Bundler 3.0:

- Hot reloading is limited to macOS and Linux.
- Signing of Linux artifacts is not supported.
- The App Store and the Google Play Store aren't officially supported (i.e. Swift Bundler can't produce IPAs or AABs yet).

## What’s next

The next few improvements that we're working on are:

- support for shipping to the App Store and the Google Play Store
- improved hot reloading incremental build speeds
- an improved templating system (which is [already in the works](https://github.com/moreSwift/swift-bundler/tree/stackotter/improved_templating))

We would love to see more people testing Swift Bundler on Windows and Android. Those are the platforms where we need the most feedback right now.

## Thanks

Thank you to everyone who contributed to Swift Bundler 3.0: kabiroberai, furby-tm, JoshBashed, alessiodionisi, 0xZaph, ctreffs, gregcotten, bbrk24, MiaKoring, ghall89, mba6comma1, TheConnorJohnson, GtechGovind, nhedger, itjustcrashed, and furbytm.

## Links

- [Swift Bundler 3.0 release notes](https://github.com/moreSwift/swift-bundler/releases/tag/v3.0.0)
- [3.1.0 release notes](https://github.com/moreSwift/swift-bundler/releases/tag/v3.1.0)
- [Documentation](https://swiftbundler.dev/documentation/swift-bundler)
- [GitHub](https://github.com/moreSwift/swift-bundler)
- [Discord](https://moreswift.dev/discord)
- [Sponsor moreSwift](https://opencollective.com/moreswift)
