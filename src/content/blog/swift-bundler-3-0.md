---
title: "Swift Bundler 3.0: ship Swift apps anywhere"
description: "Four years after 2.0, Swift Bundler can build and package SwiftPM apps for macOS, iOS, tvOS, visionOS, Linux, Windows and Android — with native installers, hot reloading, and no Xcode project required."
date: 2026-11-29
tags: ["swift-bundler", "release"]
author: "Rohan van Klinken"
draft: true
image: "/images/blog/swift-bundler-3.0-poster.png"
---




Swift Bundler is a build and packaging tool for SwiftPM executables. It is not a dependency manager, and it is not a UI framework. It takes the executable SwiftPM already builds and turns it into the thing users actually install: an `.app`, an `.msi`, an AppImage, an RPM, an APK — with signing where the platform supports it.

3.0 is the biggest release since the project began. It has been four years since 2.0, and the scope has changed completely: Swift Bundler now targets **macOS, iOS, tvOS, visionOS, Linux, Windows and Android** from one `Bundler.toml`.

![Swift Bundler demo](/images/blog/swift-bundler-3.0-demo.gif)

## Install

macOS / Linux:

```sh
curl -fsSL https://sbun.dev/install.sh | sh
```

Windows:

```pwsh
powershell -c "irm sbun.dev/install.ps1|iex"
```

The CLI’s canonical name is now **`sbun`**. The old `swift-bundler` spelling still works. 3.1.0 is the current release; it adds `config_version`, and that is what the examples below use.

## Quick start

```sh
sbun create HelloWorld --template SwiftUI
cd HelloWorld
sbun run
```

When you are ready to ship:

```sh
sbun bundle -p macOS
```

That produces a real app bundle, not just a binary. For other destinations:

```sh
sbun bundle -p windows   # .msi
sbun bundle -p linux     # AppImage or RPM
sbun bundle -p android   # .apk
```

You can also use Swift Bundler with any Swift UI framework — SwiftUI, AppKit, SwiftCrossUI, or your own. It is not tied to a particular UI layer.

## What’s new in 3.0

### Seven destinations

3.0 adds **iOS, Windows, Linux and Android** to the existing Apple-platform support. Along with tvOS and visionOS, that is seven destinations from one configuration file.

### Prebuilt installers for Swift Bundler itself

Swift Bundler used to be a pain to install because it could take a while to build from source. Every release now ships prebuilt distributions for macOS, Linux and Windows, so installation is a single command.

### Hot reloading on macOS and Linux

3.0 introduces a new hot reloading system for macOS and Linux. It requires a UI framework that implements Swift Bundler’s hot reloading protocol; [SwiftCrossUI](https://swiftcrossui.dev) supports it out of the box.

### A real configuration system

`Bundler.toml` now supports:

- `config_version`, so an older CLI can tell you exactly which version it needs
- conditional overlays for platform-specific configuration
- shared defaults with per-platform extensions
- Windows application manifests and WiX installer elements
- Android permissions and SDK settings
- Java/Kotlin source directories for Android targets

A minimal config still only needs three properties:

```toml
config_version = "3.1.0"

[apps.HelloWorld]
product = "HelloWorld"
identifier = "dev.example.HelloWorld"
version = "1.0.0"
```

And a platform-specific overlay stays out of the way until it is needed:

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

### Device and simulator management

iOS and Android device handling is now unified:

```sh
sbun device ls
sbun run --device "John Appleseed's iPhone"
sbun simulator ls
sbun simulator boot "iPhone 17"
sbun run --simulator "iPhone 17"
```

### Signing and native installers

Swift Bundler can produce:

- a signed `.app` for macOS, with Developer ID or ad-hoc signing
- provisioning-profile-based builds for iOS, tvOS and visionOS
- `.msi` and portable Windows builds, with Windows code signing
- AppImage, RPM and portable Linux directories
- `.apk` for Android

### Xcode is still supported

If you want to use Xcode as your IDE, you can:

```sh
sbun generate-xcode-support
open Package.swift
```

Swift Bundler complements Xcode; it does not try to replace it for Apple-only GUI workflows.

## Platform status

Some of these destinations are newer than others. That is worth saying plainly.

| Destination | Formats | Status |
| --- | --- | --- |
| macOS | `.app` | Production |
| Linux | AppImage, RPM, portable directory | Production |
| Windows | `.msi`, portable directory | New; expect rough edges |
| iOS / tvOS / visionOS | `.app` | Supported; requires the Apple toolchain |
| Android | `.apk` | New; active development |

Known gaps:

- Hot reloading is macOS and Linux only.
- Linux RPM/AppImage signing is not supported yet.
- App Store and Google Play Store shipping are not part of 3.0; they are next on the list.
- Windows and Android are new. Expect rough edges, and please report them.

## Who it’s for

Swift Bundler is for people who:

- build SwiftPM-first apps and want a real app bundle without maintaining an Xcode project
- ship from CI and need repeatable packaging
- target Linux, Windows or Android from a Swift codebase
- build internal tools or cross-platform utilities where a web wrapper is the wrong trade-off

It is probably **not** for you if you only build Apple-platform GUI apps inside Xcode and never need to package outside it. Xcode is still the better tool for that workflow, and Swift Bundler can generate Xcode support when you want both.

## In production

Video Village’s plugin manager ships on Linux as a SwiftCrossUI app bundled by Swift Bundler. Their Windows consolidation is in progress.

Other apps built with Swift Bundler include [Delta Client](https://github.com/stackotter/delta-client), [ModularMTL](https://github.com/JezewskiG/ModularMTL), and [AutoDock](https://github.com/ghall89/AutoDock). If you have shipped something with it, I would love to add it to the list.

## What’s next

The next few things on the list:

- App Store and Google Play Store shipping
- faster incremental hot reloading
- an improved templating system
- more Windows and Android testing

If you can test on Windows or Android, that is the most useful feedback right now. Reproducible bug reports are gold.

## Thanks

3.0 includes work from a lot of people: bbrk24, MiaKoring, mba6comma1, furby-tm, ctreffs, gregcotten, JoshBashed, nhedger, GtechGovind, itjustcrashed, kabiroberai, 0xZaph, alessiodionisi, ghall89, TheConnorJohnson, and everyone else in the release notes. Thank you.

## Links

- [Swift Bundler 3.0 release notes](https://github.com/moreSwift/swift-bundler/releases/tag/v3.0.0)
- [3.1.0 release notes](https://github.com/moreSwift/swift-bundler/releases/tag/v3.1.0)
- [Documentation](https://swiftbundler.dev/documentation/swift-bundler)
- [GitHub](https://github.com/moreSwift/swift-bundler)
- [Discord](https://moreswift.dev/discord)
- [Sponsor moreSwift](https://opencollective.com/moreswift)

moreSwift is community funded. Sponsorship pays for maintenance, releases, and the time that goes into the unglamorous parts: signing, installers, platform quirks, and the bug reports that only show up on someone else’s machine.
