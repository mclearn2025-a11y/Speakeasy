// Registers Communara's own SpeakerVoice plugin with Capacitor when the app starts.
// © 2026 McLearn Media LLC

package com.mclearnmedia.communara;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(SpeakerVoicePlugin.class);
        super.onCreate(savedInstanceState);
    }
}
