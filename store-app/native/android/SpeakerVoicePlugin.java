// SpeakerVoice: Communara's voice on Android.
// Android's app frame has no web speech, so every word is spoken here with the phone's TextToSpeech.
// When speaker = true (the Speak button), sound goes through the phone's built-in speaker, even with
// headphones connected, so the person nearby can hear. Afterward sound goes back to normal.
// © 2026 McLearn Media LLC

package com.mclearnmedia.communara;

import android.content.Context;
import android.media.AudioAttributes;
import android.media.AudioDeviceInfo;
import android.media.AudioManager;
import android.os.Build;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;

import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

@CapacitorPlugin(name = "SpeakerVoice")
public class SpeakerVoicePlugin extends Plugin {
    private TextToSpeech tts;
    private boolean ready = false;
    private boolean failed = false;
    private final List<PluginCall> waiting = new ArrayList<>();
    private AudioManager audio;
    private boolean routed = false;
    private int seq = 0;

    @Override
    public void load() {
        audio = (AudioManager) getContext().getSystemService(Context.AUDIO_SERVICE);
        tts = new TextToSpeech(getContext(), status -> {
            ready = status == TextToSpeech.SUCCESS;
            failed = !ready;
            if (ready) {
                tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                    @Override public void onStart(String id) { }
                    @Override public void onDone(String id) { restore(); }
                    @Override public void onError(String id) { restore(); }
                    @Override public void onStop(String id, boolean interrupted) { restore(); }
                });
            }
            List<PluginCall> calls;
            synchronized (waiting) { calls = new ArrayList<>(waiting); waiting.clear(); }
            for (PluginCall c : calls) { if (ready) doSpeak(c); else c.reject("This phone has no text-to-speech voice."); }
        });
    }

    @PluginMethod
    public void speak(PluginCall call) {
        if (ready) { doSpeak(call); return; }
        if (failed || tts == null) { call.reject("This phone has no text-to-speech voice."); return; }
        synchronized (waiting) { waiting.add(call); }
    }

    @PluginMethod
    public void stop(PluginCall call) {
        if (tts != null) tts.stop();
        restore();
        call.resolve();
    }

    private void doSpeak(PluginCall call) {
        String text = call.getString("text", "");
        if (text == null || text.isEmpty()) { call.resolve(); return; }
        String lang = call.getString("lang", "en-US");
        Float rate = call.getFloat("rate", 1f);
        Float pitch = call.getFloat("pitch", 1f);
        Float volume = call.getFloat("volume", 1f);
        Boolean speaker = call.getBoolean("speaker", false);

        tts.stop();
        restore();
        Locale loc = Locale.forLanguageTag(lang);
        int ok = tts.setLanguage(loc);
        if (ok == TextToSpeech.LANG_MISSING_DATA || ok == TextToSpeech.LANG_NOT_SUPPORTED) tts.setLanguage(new Locale(loc.getLanguage()));
        tts.setSpeechRate(rate == null ? 1f : rate);
        tts.setPitch(pitch == null ? 1f : pitch);

        boolean toSpeaker = speaker != null && speaker;
        AudioAttributes attrs = new AudioAttributes.Builder()
                .setUsage(toSpeaker ? AudioAttributes.USAGE_VOICE_COMMUNICATION : AudioAttributes.USAGE_MEDIA)
                .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                .build();
        tts.setAudioAttributes(attrs);
        if (toSpeaker) routeToSpeaker();

        Bundle params = new Bundle();
        params.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, volume == null ? 1f : Math.max(0f, Math.min(1f, volume)));
        int r = tts.speak(text, TextToSpeech.QUEUE_FLUSH, params, "communara-" + (++seq));
        if (r == TextToSpeech.ERROR) { restore(); call.reject("Speech failed."); return; }
        call.resolve();
    }

    private void routeToSpeaker() {
        if (audio == null) return;
        try {
            if (Build.VERSION.SDK_INT >= 31) {
                for (AudioDeviceInfo d : audio.getAvailableCommunicationDevices()) {
                    if (d.getType() == AudioDeviceInfo.TYPE_BUILTIN_SPEAKER) { audio.setCommunicationDevice(d); routed = true; break; }
                }
            } else {
                audio.setMode(AudioManager.MODE_IN_COMMUNICATION);
                audio.setSpeakerphoneOn(true);
                routed = true;
            }
        } catch (Exception ignored) { routed = false; }
    }

    private void restore() {
        if (!routed || audio == null) return;
        routed = false;
        try {
            if (Build.VERSION.SDK_INT >= 31) {
                audio.clearCommunicationDevice();
            } else {
                audio.setSpeakerphoneOn(false);
                audio.setMode(AudioManager.MODE_NORMAL);
            }
        } catch (Exception ignored) { }
    }

    @Override
    protected void handleOnDestroy() {
        if (tts != null) { tts.stop(); tts.shutdown(); }
        restore();
    }
}
