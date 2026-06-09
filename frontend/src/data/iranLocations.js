// Real Iranian cities / steel-industry hubs
// [lat, lng]
export const IRAN_CITIES = {
  Tehran: [35.6892, 51.389],
  Isfahan: [32.6546, 51.668],
  Mashhad: [36.2605, 59.6168],
  Tabriz: [38.0962, 46.2738],
  Ahvaz: [31.3203, 48.6692],
  Bandar_Abbas: [27.1832, 56.2666],
  Shiraz: [29.5918, 52.5837],
  Qom: [34.6416, 50.8746],
  Kerman: [30.2839, 57.0834],
  Yazd: [31.8974, 54.3569],
  Arak: [34.0917, 49.6892],
  Zarand: [30.8133, 56.5644],
  Sirjan: [29.4519, 55.6806],
  Bafq: [31.6028, 55.4053],
  Sangan: [34.4, 60.27],
  Gol_e_Gohar: [29.0833, 55.3167],
  Chadormalu: [32.295, 55.4889],
  Mobarakeh: [32.2, 51.45],
  Khouzestan: [31.4, 48.8],
  Hormozgan: [27.5, 56.0],
  Kashan: [33.9831, 51.4364],
  Rasht: [37.2683, 49.589],
  Qazvin: [36.2688, 50.0041],
  Hamedan: [34.7984, 48.5146],
};

// Factories — steel plants
export const FACTORIES = [
  { id: 'F-01', name: 'Mobarakeh Steel', city: 'Mobarakeh', coords: IRAN_CITIES.Mobarakeh, capacity_t: 10500000 },
  { id: 'F-02', name: 'Khouzestan Steel', city: 'Ahvaz', coords: IRAN_CITIES.Ahvaz, capacity_t: 3500000 },
  { id: 'F-03', name: 'Esfahan Steel', city: 'Isfahan', coords: IRAN_CITIES.Isfahan, capacity_t: 3200000 },
  { id: 'F-04', name: 'Hormozgan Steel', city: 'Bandar Abbas', coords: IRAN_CITIES.Bandar_Abbas, capacity_t: 1500000 },
  { id: 'F-05', name: 'South Kaveh Steel', city: 'Bandar Abbas', coords: [27.1, 56.4], capacity_t: 1200000 },
  { id: 'F-06', name: 'Chadormalu Pellet', city: 'Chadormalu', coords: IRAN_CITIES.Chadormalu, capacity_t: 3400000 },
  { id: 'F-07', name: 'Sirjan Iranian Steel', city: 'Sirjan', coords: IRAN_CITIES.Sirjan, capacity_t: 800000 },
  { id: 'F-08', name: 'Arak Steel', city: 'Arak', coords: IRAN_CITIES.Arak, capacity_t: 600000 },
  { id: 'F-09', name: 'Yazd Alloy Steel', city: 'Yazd', coords: IRAN_CITIES.Yazd, capacity_t: 550000 },
  { id: 'F-10', name: 'Tabriz Rolling Mill', city: 'Tabriz', coords: IRAN_CITIES.Tabriz, capacity_t: 450000 },
  { id: 'F-11', name: 'Kerman Steel', city: 'Kerman', coords: IRAN_CITIES.Kerman, capacity_t: 700000 },
  { id: 'F-12', name: 'Qom Pipe & Tube', city: 'Qom', coords: IRAN_CITIES.Qom, capacity_t: 300000 },
];

// Mines — iron ore
export const MINES = [
  { id: 'M-01', name: 'Gol-e-Gohar Mine', city: 'Sirjan', coords: IRAN_CITIES.Gol_e_Gohar, ore: 'Iron Ore' },
  { id: 'M-02', name: 'Chadormalu Mine', city: 'Bafq', coords: IRAN_CITIES.Chadormalu, ore: 'Iron Ore' },
  { id: 'M-03', name: 'Sangan Mine', city: 'Khaf', coords: IRAN_CITIES.Sangan, ore: 'Iron Ore' },
  { id: 'M-04', name: 'Bafq Mine', city: 'Bafq', coords: IRAN_CITIES.Bafq, ore: 'Iron Ore' },
  { id: 'M-05', name: 'Zarand Coal Mine', city: 'Zarand', coords: IRAN_CITIES.Zarand, ore: 'Coking Coal' },
  { id: 'M-06', name: 'Mishdovan Mine', city: 'Bafq', coords: [31.7, 55.6], ore: 'Iron Ore' },
  { id: 'M-07', name: 'Choghart Mine', city: 'Bafq', coords: [31.7, 55.45], ore: 'Iron Ore' },
  { id: 'M-08', name: 'Sechahun Mine', city: 'Bafq', coords: [31.55, 55.3], ore: 'Iron Ore' },
];

// Warehouses
export const WAREHOUSES = [
  { id: 'W-01', name: 'Tehran Central DC', city: 'Tehran', coords: IRAN_CITIES.Tehran },
  { id: 'W-02', name: 'Isfahan DC', city: 'Isfahan', coords: IRAN_CITIES.Isfahan },
  { id: 'W-03', name: 'Bandar Abbas Port DC', city: 'Bandar Abbas', coords: IRAN_CITIES.Bandar_Abbas },
  { id: 'W-04', name: 'Mashhad DC', city: 'Mashhad', coords: IRAN_CITIES.Mashhad },
  { id: 'W-05', name: 'Tabriz DC', city: 'Tabriz', coords: IRAN_CITIES.Tabriz },
  { id: 'W-06', name: 'Shiraz DC', city: 'Shiraz', coords: IRAN_CITIES.Shiraz },
];

// Map view defaults
export const IRAN_CENTER = [32.4279, 53.688];
export const IRAN_ZOOM = 6;
