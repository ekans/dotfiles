// What Super+Space leads to: the leader menu's keys (Leader.qml), in the
// order its pages show them. leader.mjs says what an entry can hold; Quickshell
// reloads the bar when this file is saved, and tests/leader.test.mjs checks it.
//
// Every pick runs a command once the menu has given the keyboard back, and
// this is the only way to a plugin: none has a niri bind of its own.

// `qs -c <config> ipc call <target> <function> <args…>`
function qs(config, target, fn) {
    return ["qs", "-c", config, "ipc", "call", target, fn].concat(Array.prototype.slice.call(arguments, 3));
}

// Sets the power profile through the power-profiles D-Bus API, which TuneD's
// tuned-ppd serves; powerprofilesctl is not installed.
function powerProfile(profile) {
    return ["busctl", "set-property", "org.freedesktop.UPower.PowerProfiles", "/org/freedesktop/UPower/PowerProfiles",
        "org.freedesktop.UPower.PowerProfiles", "ActiveProfile", "s", profile];
}

export const MENU = [
    { key: "b", name: "bb", args: qs("bb-new", "bbnew", "choices"), children: [
        // "" leaves a setting as bb-new has it; a project "?" opens its list.
        { key: "n", name: "new thread", run: qs("bb-new", "bbnew", "openWith", "{model}", "{effort}", "", "{permission}") },
        { key: "p", name: "new thread in a project…", run: qs("bb-new", "bbnew", "openWith", "{model}", "{effort}", "?", "{permission}") },
        { key: "g", name: "go to…", run: qs("bb-go", "bbgo", "toggle") },
        { key: "a", name: "ask about the screen", run: ["sh", "-c", "exec \"$HOME/.local/bin/pick-to-bb\""] },
    ] },
    { key: "v", name: "clipboard", children: [
        { key: "v", name: "history", run: qs("clipboard", "clipboard", "toggle") },
        { key: "i", name: "copied images line", run: qs("clipboard", "line", "toggle") },
    ] },
    { key: "s", name: "snippets", children: [
        { key: "s", name: "insert a snippet", run: qs("snippets", "snippets", "toggle") },
        { key: "c", name: "capture the selection", run: qs("snippets", "snippets", "capture") },
    ] },
    { key: "t", name: "translate", children: [
        { key: "w", name: "word", run: qs("chauvenity", "translate", "run", "word") },
        { key: "p", name: "paragraph", run: qs("chauvenity", "translate", "run", "paragraph") },
        { key: "f", name: "fix the English", run: qs("chauvenity", "translate", "run", "fix") },
        { key: "t", name: "chooser", run: qs("chauvenity", "translate", "choose") },
    ] },
    { key: "n", name: "notifications", children: [
        { key: "d", name: "do not disturb", run: qs("chauvenity", "notifications", "dnd") },
        { key: "x", name: "put away", run: qs("chauvenity", "notifications", "close") },
    ] },
    { key: "p", name: "pull requests", run: qs("pr-review", "prreview", "toggle") },
    { key: "c", name: "caffeine", run: qs("chauvenity", "caffeine", "toggle") },
    { key: "a", name: "light / dark", run: qs("chauvenity", "appearance", "toggle") },
    { key: "e", name: "power profile", children: [
        { key: "s", name: "power saver", run: powerProfile("power-saver") },
        { key: "b", name: "balanced", run: powerProfile("balanced") },
        { key: "p", name: "performance", run: powerProfile("performance") },
    ] },
    { key: "w", name: "walkpad", children: [
        { key: "w", name: "panel", run: qs("chauvenity", "bar", "toggle", "walkpad") },
        { key: "f", name: "finish the walk", run: qs("chauvenity", "walkpad", "finish") },
        { key: "c", name: "connect on/off", run: qs("chauvenity", "walkpad", "connect") },
    ] },
    { key: "o", name: "bar panel", bar: qs("chauvenity", "bar", "toggle", "{item}") },
    { key: "h", name: "bar hints", run: qs("chauvenity", "bar", "hints") },
    { key: "?", name: "keyboard shortcuts", run: qs("chauvenity", "keys", "toggle") },
];
