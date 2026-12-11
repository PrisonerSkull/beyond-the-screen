/*
 * ARCADE HOTSPOT POSITIONS
 * Coordinates are percentages of the arcade video frame (848 x 434).
 * Keep the video and the transparent buttons inside the same .arcade-stage
 * so the buttons scale with the artwork on every screen size.
 */
window.EXTRA_CONTENT_CONFIG = {
  stageWidth: 848,
  stageHeight: 434,
  hotspots: [
    { id: '07', left: 6.2, top: 40.5, width: 14.2, height: 27.5 },
    { id: '08', left: 20.8, top: 40.5, width: 14.2, height: 27.5 },
    { id: '09', left: 35.2, top: 40.5, width: 14.0, height: 27.5 }
  ]
};
