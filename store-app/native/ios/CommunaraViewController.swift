// Registers Communara's own SpeakerVoice plugin with Capacitor when the app starts.
// © 2026 McLearn Media LLC

import UIKit
import Capacitor

class CommunaraViewController: CAPBridgeViewController {
    override open func capacitorDidLoad() {
        bridge?.registerPluginInstance(SpeakerVoicePlugin())
    }
}
