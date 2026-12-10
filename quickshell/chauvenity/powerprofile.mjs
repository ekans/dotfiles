// The power profile (PowerProfile.qml): power-saver, balanced or performance,
// on the power-profiles D-Bus API of the system bus, which TuneD's tuned-ppd
// serves; powerprofilesctl is not installed.
//
// Plain ECMAScript, no QML: the bar imports it, as does leader-menu.mjs, and
// tests/powerprofile.test.mjs runs it under node. Keep to what Qt's
// JavaScript engine parses.

// The order a click goes through them.
export const PROFILES = ["power-saver", "balanced", "performance"];

// "power-saver", "balanced", "performance", or null for a line that holds no
// profile. Takes the output of `busctl get-property … ActiveProfile` (`s
// "balanced"`) and the PropertiesChanged lines of `gdbus monitor`, which name
// it `'ActiveProfile': <'balanced'>`, alike. A PropertiesChanged that leaves
// the profile alone (its holds, say) holds none.
export function readProfile(line) {
    const match = /^s "([a-z-]+)"$|'ActiveProfile': <'([a-z-]+)'>/.exec(line.trim());
    if (!match) return null;
    const profile = match[1] ?? match[2];
    return PROFILES.includes(profile) ? profile : null;
}

// The profile a click goes to after `profile`, back to the first after the
// last.
export function nextProfile(profile) {
    return PROFILES[(PROFILES.indexOf(profile) + 1) % PROFILES.length];
}

// The command that sets the profile to `profile`.
export function setProfile(profile) {
    return ["busctl", "set-property", "org.freedesktop.UPower.PowerProfiles", "/org/freedesktop/UPower/PowerProfiles",
        "org.freedesktop.UPower.PowerProfiles", "ActiveProfile", "s", profile];
}
