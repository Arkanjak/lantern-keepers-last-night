// Scene definitions: names, walk lines, and the clickable hotspots in each place.
export const scenes = {
  harbor: {
    name: 'Harbor Steps',
    floorY: 452,
    hotspots: [
      { id: 'storm-glass', label: 'Look at the storm glass', x: 118, y: 300, w: 54, h: 96, walkX: 190 },
      { id: 'fish-bucket', label: 'Take a fish', x: 268, y: 398, w: 74, h: 58, walkX: 330 },
      { id: 'miso', label: 'Talk to Miso the cat', x: 556, y: 404, w: 96, h: 56, walkX: 520 },
      { id: 'cottage-door', label: 'Go into the cottage', x: 742, y: 268, w: 92, h: 188, walkX: 760 },
      { id: 'tower-path', label: 'Climb to the lantern room', x: 30, y: 120, w: 120, h: 300, walkX: 120 },
    ],
  },
  cottage: {
    name: "Keeper's Cottage",
    floorY: 452,
    hotspots: [
      { id: 'table', label: 'Look at the table', x: 330, y: 330, w: 220, h: 90, walkX: 430 },
      { id: 'oil-store', label: 'Open the oil store', x: 700, y: 210, w: 150, h: 240, walkX: 690 },
      { id: 'window', label: 'Look out the window', x: 96, y: 120, w: 170, h: 150, walkX: 190 },
      { id: 'cottage-exit', label: 'Step outside', x: 856, y: 260, w: 84, h: 196, walkX: 850 },
    ],
  },
  lantern: {
    name: 'Lantern Room',
    floorY: 462,
    hotspots: [
      { id: 'great-lamp', label: 'Tend the great lamp', x: 408, y: 150, w: 150, h: 220, walkX: 400 },
      { id: 'lens', label: 'Polish the lens', x: 600, y: 170, w: 130, h: 190, walkX: 610 },
      { id: 'logbook', label: 'Read the logbook', x: 150, y: 360, w: 110, h: 70, walkX: 230 },
      { id: 'lantern-exit', label: 'Go down the stairs', x: 846, y: 300, w: 90, h: 170, walkX: 840 },
    ],
  },
};

export function currentHotspots(sceneId) {
  return scenes[sceneId].hotspots;
}

export function hotspotAt(sceneId, px, py) {
  const list = currentHotspots(sceneId);
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    if (px >= h.x && px <= h.x + h.w && py >= h.y && py <= h.y + h.h) return h;
  }
  return null;
}
