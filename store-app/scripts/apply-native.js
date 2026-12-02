// Puts the SpeakerVoice plugin into the iOS and Android projects that `npx cap add` creates.
const fs = require("fs"), path = require("path");
const HERE = path.resolve(__dirname, "..");
const copy = (from, to) => { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); console.log("  ", path.relative(HERE, to)); };
// iOS
const ios = path.join(HERE, "ios", "App", "App");
if (fs.existsSync(ios)) {
  copy(path.join(HERE, "native/ios/SpeakerVoicePlugin.swift"), path.join(ios, "SpeakerVoicePlugin.swift"));
  copy(path.join(HERE, "native/ios/CommunaraViewController.swift"), path.join(ios, "CommunaraViewController.swift"));
  const sb = path.join(ios, "Base.lproj", "Main.storyboard");
  if (fs.existsSync(sb)) {
    let x = fs.readFileSync(sb, "utf8");
    x = x.replace(/customClass="CAPBridgeViewController" customModule="Capacitor"/, 'customClass="CommunaraViewController" customModule="App" customModuleProvider="target"');
    fs.writeFileSync(sb, x); console.log("   Main.storyboard now uses CommunaraViewController");
  }
  const plist = path.join(ios, "Info.plist");
  if (fs.existsSync(plist)) {
    let x = fs.readFileSync(plist, "utf8");
    // Apple requires a plain reason for every permission. Without the camera one, iOS closes the app when a caregiver films a sign.
    // Microphone: the phone's camera records sound with a sign video, and iPhones only let an app pick the built-in speaker
    // while headphones are in if its sound session also allows recording. Communara never listens on its own.
    const keys = {
      NSCameraUsageDescription: "Communara uses the camera only when a caregiver chooses to film a sign or take a photo for a word. It stays on this device.",
      NSMicrophoneUsageDescription: "Communara uses the microphone only for sound in a sign video a caregiver films, and so the Speak button can use the phone speaker while headphones are connected. It never listens on its own.",
      NSPhotoLibraryUsageDescription: "Communara opens your photos only when you choose a picture or video for a word. It stays on this device.",
    };
    let added = [];
    for (const [k, v] of Object.entries(keys)) if (!x.includes(k)) { x = x.replace(/<dict>/, `<dict>\n\t<key>${k}</key>\n\t<string>${v}</string>`); added.push(k); }
    // Communara uses no encryption of its own beyond what iOS provides, so App Store Connect won't ask the export question on every upload.
    if (!x.includes("ITSAppUsesNonExemptEncryption")) { x = x.replace(/<dict>/, "<dict>\n\t<key>ITSAppUsesNonExemptEncryption</key>\n\t<false/>"); added.push("ITSAppUsesNonExemptEncryption"); }
    if (added.length) { fs.writeFileSync(plist, x); console.log("   Info.plist: added " + added.join(", ")); }
  }
  try {
    require("child_process").execFileSync("ruby", [path.join(__dirname, "add-ios-files.rb")], { stdio: "inherit" });
  } catch {
    console.log("   iOS: couldn't add the Swift files automatically (needs Ruby + the xcodeproj gem).");
    console.log("   In Xcode, drag SpeakerVoicePlugin.swift and CommunaraViewController.swift into the App group once (Add to target: App).");
  }
}
// Version numbers come from package.json (2.1.0 → Android versionCode 20100, iOS build 20100)
const ver = require(path.join(HERE, "package.json")).version;
const code = ver.split(".").map(Number).reduce((a, n, i) => a + n * [10000, 100, 1][i], 0);
const pbx = path.join(HERE, "ios", "App", "App.xcodeproj", "project.pbxproj");
if (fs.existsSync(pbx)) {
  let x = fs.readFileSync(pbx, "utf8");
  x = x.replace(/MARKETING_VERSION = [^;]+;/g, `MARKETING_VERSION = ${ver};`).replace(/CURRENT_PROJECT_VERSION = [^;]+;/g, `CURRENT_PROJECT_VERSION = ${code};`);
  fs.writeFileSync(pbx, x); console.log(`   iOS version ${ver} (${code})`);
}
const gradle = path.join(HERE, "android", "app", "build.gradle");
if (fs.existsSync(gradle)) {
  let x = fs.readFileSync(gradle, "utf8");
  x = x.replace(/versionCode \d+/, `versionCode ${code}`).replace(/versionName "[^"]*"/, `versionName "${ver}"`);
  fs.writeFileSync(gradle, x); console.log(`   Android version ${ver} (${code})`);
}
// Android
const android = path.join(HERE, "android", "app", "src", "main");
if (fs.existsSync(android)) {
  const pkg = path.join(android, "java", "com", "mclearnmedia", "communara");
  copy(path.join(HERE, "native/android/SpeakerVoicePlugin.java"), path.join(pkg, "SpeakerVoicePlugin.java"));
  copy(path.join(HERE, "native/android/MainActivity.java"), path.join(pkg, "MainActivity.java"));
  const man = path.join(android, "AndroidManifest.xml");
  let m = fs.readFileSync(man, "utf8");
  if (!m.includes("MODIFY_AUDIO_SETTINGS")) {
    m = m.replace("</manifest>", '    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />\n</manifest>');
    fs.writeFileSync(man, m); console.log("   AndroidManifest: added MODIFY_AUDIO_SETTINGS");
  }
}
