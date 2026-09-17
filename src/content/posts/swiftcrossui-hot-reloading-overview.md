title: A tour of SwiftCrossUI hot reloading
author: stackotter
date: 17/09/2026
overview: Want to use hot reloading to speed up your workflow? This tour is for you! Want to add hot reloading support to your own UI framework? This tour is also for you!
---
[SwiftCrossUI](https://swiftcrossui.dev) supports hot reloading on both macOS, and Linux ([as of this June](https://github.com/moreSwift/swift-bundler/pull/193))!

We'll start off with a high level overview of SwiftCrossUI hot reloading, and once we've got the basics down we'll have a look at the juicy technical details that make it all tick.

And finally, in case you're working on a UI framework, we'll go over how third party frameworks can make use of Swift Bundler's intentionally open hot reloading system!

## Table of contents

1. [Getting started](#getting-started)
2. [Under the hood](#under-the-hood)
3. [Bringing hot reloading to new frameworks](#bringing-hot-reloading-to-new-frameworks)

## Getting started

SwiftCrossUI hot reloading requires using Swift Bundler to build your project, and instrumenting your main `App` struct with a few macro invocations.

SwiftCrossUI's [hot reloading documentation](https://docs.swiftcrossui.dev/documentation/swiftcrossui/hot-reloading) covers everything in great detail. If you want to try out hot reloading for yourself give it a read!

For the sake of this article we'll just go over enough of the basics to put the technical details in context.

### Making sure that Swift Bundler can build your project

If you're already using Swift Bundler for your project, then you can move on to [instrumenting your app](#instrumenting-your-app). Otherwise, follow [Swift Bundler's migration guide](https://swiftbundler.dev/documentation/swift-bundler/migrating-to-swift-bundler) before continuing.

### Instrumenting your app

Instrumenting an app involves making three changes to its main app file;

1. Importing the `SwiftBundlerRuntime`,
2. Annotating the app with `@HotReloadable`, and
3. Wrapping the main scene's content with the `#hotReloadable` macro

Here's what that looks like in practice;

```swift
import DefaultBackend
import SwiftCrossUI
import SwiftBundlerRuntime // 1.

@main
@HotReloadable // 2.
struct MyApp: App {
  // ...

  var body: some Scene {
    WindowGroup("MyApp") {
      #hotReloadable { // 3.
        Text("This is my app!")
      }
    }
  }
}
```

### Starting a hot reloading session

Once a project supports hot reloading, starting a hot reloading session is as simple as adding the `--hot` flag to your Swift Bundler invocation;

```sh
swift-bundler run --hot
```

Any changes within your project's `Sources` directory will trigger a rebuild followed by a hot reload.

## Under the hood

The first major challenge involved in hot reloading Swift application code is figuring out how to load new code into an existing process. There's really only one sensible way to do that in a compiled language: dynamic libraries. But how can one compile an application as a dynamic library? SwiftPM certainly doesn't support such a feature.

Luckily for us SwiftPM exposes all of the commands that it runs in `.build/<configuration>.yaml`. After building an application's main executable product, we can parse out the command that SwiftPM ran to link the final executable, and then run the command ourselves with some minor modifications. On macOS Swift Bundler appends `-Xcc -dynamiclib` to the link command's arguments, and on Linux it replaces `-emit-executable` with `-emit-library`.

Having a dynamic library containing all of our application code is a good first step, but it's not enough to achieve hot reloading on its own. We need a way for the existing process to defer responsibility to the 

- Start on the Swift Bundler side of things. First step is figuring out how to load new code into an existing process. Generally achieved using dynamic libraries. How do we compile an executable target into a dynamic library? Gross linker tricks!
- Next we need a way to instruct an app to load the new code. Client-server communication. SwiftBundlerRuntime ships a HotReloadingClient that automatically connects back to HotReloadingServer socket provided via environment variable at run time.
- HotReloadingClient notifies framework once new dylib is ready
- The next challenge is finding a way to get the new dylib to produce the views that we want to reload. That's where macros come in. We use them to generate a hot reloading entry point that gets exported from the dylib. The entry point takes an integer as input and then computes and returns the requested view as a type-erased HotReloadableView
