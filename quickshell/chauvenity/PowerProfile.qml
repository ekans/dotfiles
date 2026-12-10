// The bar's power profile: a leaf in power-saver, a balance in balanced, a
// bolt in performance. No panel; a click goes to the next one. The profile it
// shows and sets lives in shell.qml. Drawn rather than taken from the icon
// theme, so it takes the bar's colours.

import QtQuick
import QtQuick.Shapes

Item {
    id: powerProfile

    required property var theme
    // "power-saver", "balanced" or "performance"; "" until the power-profiles
    // service has answered, and nothing shows.
    required property string profile
    // Its hint, as shell.qml's `keyboard` section describes; hints.mjs picks
    // the letter.
    property string hintName: "powerprofile"

    signal cycled()

    visible: powerProfile.profile !== ""
    implicitWidth: 16 + 12
    implicitHeight: 22

    Rectangle {
        anchors.fill: parent
        radius: 4
        color: mouse.containsMouse ? powerProfile.theme.hoverColor : "transparent"
    }

    Shape {
        anchors.centerIn: parent
        width: 16
        height: 16
        preferredRendererType: Shape.CurveRenderer

        ShapePath {
            strokeColor: powerProfile.theme.fgColor
            strokeWidth: 1.4
            fillColor: "transparent"
            capStyle: ShapePath.RoundCap
            joinStyle: ShapePath.RoundJoin
            PathSvg {
                path: powerProfile.profile === "power-saver"
                    ? "M2.5 13.5C2.5 7 6.5 2.5 13.5 2.5C13.5 9.5 9 13.5 2.5 13.5zM2.5 13.5L9 7"
                    : powerProfile.profile === "performance"
                    ? "M9.5 1.5L3.5 9h4.5l-1.5 5.5L12.5 7H8z"
                    : "M8 2.5v11M5.5 13.5h5M3 4.5h10M3 4.5L1.5 9h3zM13 4.5L11.5 9h3z"
            }
        }
    }

    // A click, the bar's hints and `qs -c chauvenity ipc call bar toggle
    // powerprofile` all come here.
    function toggle() {
        powerProfile.cycled();
    }

    MouseArea {
        id: mouse
        anchors.fill: parent
        hoverEnabled: true
        onClicked: powerProfile.toggle()
    }
}
