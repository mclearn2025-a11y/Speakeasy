// SpeakerVoice: Communara's voice on iPhone and iPad.
// Every word is spoken with the phone's own voices (AVSpeechSynthesizer).
// When speaker = true (the Speak button), the sound goes through the phone's built-in speaker,
// even with headphones connected, so the person nearby can hear. Afterward sound goes back to normal.
// © 2026 McLearn Media LLC

import Foundation
import AVFoundation
import Capacitor

@objc(SpeakerVoicePlugin)
public class SpeakerVoicePlugin: CAPPlugin, CAPBridgedPlugin, AVSpeechSynthesizerDelegate {
    public let identifier = "SpeakerVoicePlugin"
    public let jsName = "SpeakerVoice"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "speak", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise)
    ]

    private let synth = AVSpeechSynthesizer()
    private var routedToSpeaker = false

    override public func load() {
        synth.delegate = self
    }

    @objc func speak(_ call: CAPPluginCall) {
        let text = call.getString("text") ?? ""
        if text.isEmpty { call.resolve(); return }
        let lang = call.getString("lang") ?? "en-US"
        let rate = Float(call.getDouble("rate") ?? 1.0)
        let pitch = Float(call.getDouble("pitch") ?? 1.0)
        let volume = Float(call.getDouble("volume") ?? 1.0)
        let speaker = call.getBool("speaker") ?? false

        DispatchQueue.main.async {
            if self.synth.isSpeaking { self.synth.stopSpeaking(at: .immediate) }
            self.setUpSound(speaker: speaker)
            let u = AVSpeechUtterance(string: text)
            u.voice = AVSpeechSynthesisVoice(language: lang) ?? AVSpeechSynthesisVoice(language: String(lang.prefix(2)))
            // The web app uses 1.0 as normal speed; iOS uses AVSpeechUtteranceDefaultSpeechRate as normal.
            u.rate = min(max(AVSpeechUtteranceDefaultSpeechRate * rate, AVSpeechUtteranceMinimumSpeechRate), AVSpeechUtteranceMaximumSpeechRate)
            u.pitchMultiplier = min(max(pitch, 0.5), 2.0)
            u.volume = min(max(volume, 0.0), 1.0)
            self.synth.speak(u)
            call.resolve()
        }
    }

    @objc func stop(_ call: CAPPluginCall) {
        DispatchQueue.main.async {
            self.synth.stopSpeaking(at: .immediate)
            self.restoreSound()
            call.resolve()
        }
    }

    private func setUpSound(speaker: Bool) {
        let session = AVAudioSession.sharedInstance()
        do {
            if speaker {
                // Only this category lets an app pick the built-in speaker while headphones are in.
                // Communara never records anything.
                try session.setCategory(.playAndRecord, mode: .default, options: [.defaultToSpeaker, .duckOthers])
                try session.setActive(true)
                try session.overrideOutputAudioPort(.speaker)
                routedToSpeaker = true
            } else {
                if routedToSpeaker { restoreSound() }
                try session.setCategory(.playback, mode: .spokenAudio, options: [.duckOthers])
                try session.setActive(true)
            }
        } catch {
            // If iOS refuses (for example the person said no to the one-time question), speech still plays normally.
            routedToSpeaker = false
        }
    }

    private func restoreSound() {
        let session = AVAudioSession.sharedInstance()
        if routedToSpeaker {
            try? session.overrideOutputAudioPort(.none)
            try? session.setCategory(.playback, mode: .spokenAudio, options: [.duckOthers])
            routedToSpeaker = false
        }
        try? session.setActive(false, options: [.notifyOthersOnDeactivation])
    }

    public func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        if !synthesizer.isSpeaking { restoreSound() }
    }

    public func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) {
        if !synthesizer.isSpeaking { restoreSound() }
    }
}
