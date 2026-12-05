# Loopify iOS native layer

This directory contains native iOS source intended to be copied into the Capacitor-generated Xcode project by the iOS workflow.

- `LoopifyAudioSession.swift` configures AVAudioSession for playback and AirPlay/Bluetooth routing.
- `LoopifyLiveActivity.swift` is the WidgetKit/ActivityKit Live Activity and Dynamic Island view source.

Important: the Live Activity source must be added to a separate Widget Extension target in Xcode and the shared `LoopifyPlaybackAttributes` type must be available to both targets. The current automated workflow builds the Capacitor host app and audio background capability; it does not silently claim the extension is installed or signed. Finish the extension target and app-group/signing configuration in Xcode before enabling Live Activities for App Store distribution.
