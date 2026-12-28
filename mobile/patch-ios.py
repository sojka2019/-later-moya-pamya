from pathlib import Path
import plistlib

plist_path = Path("ios/App/App/Info.plist")
if not plist_path.exists():
    raise SystemExit("Info.plist not found: " + str(plist_path))

with plist_path.open("rb") as handle:
    data = plistlib.load(handle)

data["CFBundleDisplayName"] = "Remember"
data["NSMicrophoneUsageDescription"] = (
    "Remember uses the microphone to create reminders by voice."
)
data["NSSpeechRecognitionUsageDescription"] = (
    "Remember uses speech recognition to turn your voice into a reminder."
)

with plist_path.open("wb") as handle:
    plistlib.dump(data, handle)

required = (
    "NSMicrophoneUsageDescription",
    "NSSpeechRecognitionUsageDescription",
)
missing = [key for key in required if not data.get(key)]
if missing:
    raise SystemExit("Missing iOS permission text: " + ", ".join(missing))

print("iOS Info.plist updated for Remember")
