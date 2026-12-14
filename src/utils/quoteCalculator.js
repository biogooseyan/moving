import inventoryConfig from '../data/inventoryConfig.json'

export { inventoryConfig }

export const allItems = inventoryConfig.categories.flatMap((cat) => cat.items)
export const itemById = allItems.reduce((map, item) => {
  map[item.id] = item
  return map
}, {})

export const flooringOptions = [
  { value: 'ground', label: 'Ground Floor' },
  { value: '1', label: '1st Floor' },
  { value: '2', label: '2nd Floor' },
  { value: '3', label: '3rd Floor' },
  { value: '4+', label: '4th Floor or above' }
]

export const parkingOptions = [
  { value: 'close', label: 'Direct Outside', multiplier: 1, note: '< 15m' },
  { value: 'near', label: 'Near', multiplier: 1.15, note: '15–40m' },
  { value: 'far', label: 'Far', multiplier: 1.3, note: '> 40m' }
]

/* Approximate one-way distance (miles) between common UK hubs,
   used until a Distance Matrix API key is configured. */
const UK_HUBS = {
  london: { lat: 51.5074, lng: -0.1278 },
  manchester: { lat: 53.4808, lng: -2.2426 },
  birmingham: { lat: 52.4862, lng: -1.8904 },
  leeds: { lat: 53.8008, lng: -1.5491 },
  liverpool: { lat: 53.4084, lng: -2.9916 },
  bristol: { lat: 51.4545, lng: -2.5879 },
  brighton: { lat: 50.8225, lng: -0.1372 },
  reading: { lat: 51.4543, lng: -0.9781 },
  oxford: { lat: 51.752, lng: -1.2577 },
  cambridge: { lat: 52.2053, lng: 0.1218 },
  norwich: { lat: 52.6309, lng: 1.2974 },
  southampton: { lat: 50.9097, lng: -1.4044 },
  portsmouth: { lat: 50.8198, lng: -1.088 },
  plymouth: { lat: 50.3755, lng: -4.1427 },
  nottingham: { lat: 52.9548, lng: -1.1581 },
  leicester: { lat: 52.6369, lng: -1.1398 },
  coventry: { lat: 52.4068, lng: -1.5197 },
  sheffield: { lat: 53.3811, lng: -1.4701 },
  newcastle: { lat: 54.9783, lng: -1.6178 },
  glasgow: { lat: 55.8642, lng: -4.2518 },
  edinburgh: { lat: 55.9533, lng: -3.1883 },
  cardiff: { lat: 51.4816, lng: -3.1791 },
  swansea: { lat: 51.6214, lng: -3.9436 },
  exeter: { lat: 50.7184, lng: -3.5339 },
  belfast: { lat: 54.5973, lng: -5.9301 },
  luton: { lat: 51.8787, lng: -0.4200 },
  slough: { lat: 51.5106, lng: -0.5955 },
  watford: { lat: 51.6565, lng: -0.3903 },
  northampton: { lat: 52.2405, lng: -0.9027 },
  'milton keynes': { lat: 52.0406, lng: -0.7594 },
  peterborough: { lat: 52.5695, lng: -0.2405 },
  ipswich: { lat: 52.0567, lng: 1.1482 },
  canterbury: { lat: 51.2802, lng: 1.0789 },
  rochester: { lat: 51.3880, lng: 0.5067 },
  bath: { lat: 51.3811, lng: -2.3590 },
  taunton: { lat: 51.0154, lng: -3.1066 },
  truro: { lat: 50.2632, lng: -5.0510 },
  preston: { lat: 53.7632, lng: -2.7031 },
  blackburn: { lat: 53.7486, lng: -2.4829 },
  oldham: { lat: 53.5409, lng: -2.1114 },
  warrington: { lat: 53.3900, lng: -2.5970 },
  wakefield: { lat: 53.6833, lng: -1.4977 },
  doncaster: { lat: 53.5228, lng: -1.1285 },
  hull: { lat: 53.7457, lng: -0.3367 },
  derby: { lat: 52.9225, lng: -1.4746 },
  stoke: { lat: 53.0027, lng: -2.1794 },
  chester: { lat: 53.1934, lng: -2.8931 },
  stockport: { lat: 53.4106, lng: -2.1575 }
}

// London postal districts. Any outward code starting with these belongs to
// London, so "N16" is London while "NN1" (Northampton) is not.
const LONDON_AREA_CODES = ['e', 'ec', 'n', 'nw', 'se', 'sw', 'w', 'wc']
const LONDON_OUTER = ['br', 'cr', 'da', 'ig', 'kt', 'rm', 'sm', 'tw', 'ub', 'ha', 'en']

// Areas that share a single letter with a London code must match the full
// outward code (e.g. "M1" is Manchester, not a London "M" district).
const POSTCODE_TO_HUB = {
  m: 'manchester', b: 'birmingham', l: 'liverpool', s: 'sheffield', g: 'glasgow',
  ls: 'leeds', bs: 'bristol', bn: 'brighton', rg: 'reading', ox: 'oxford', cb: 'cambridge',
  nr: 'norwich', so: 'southampton', po: 'portsmouth', pl: 'plymouth', ng: 'nottingham',
  le: 'leicester', cv: 'coventry', ne: 'newcastle', eh: 'edinburgh', cf: 'cardiff',
  sa: 'swansea', ex: 'exeter', bt: 'belfast', lu: 'luton', sl: 'slough', wd: 'watford',
  nn: 'northampton', mk: 'milton keynes', pe: 'peterborough', ip: 'ipswich',
  ct: 'canterbury', me: 'rochester', ba: 'bath', ta: 'taunton', tr: 'truro',
  pr: 'preston', bb: 'blackburn', ol: 'oldham', wa: 'warrington', wf: 'wakefield',
  dn: 'doncaster', hu: 'hull', de: 'derby', st: 'stoke', ch: 'chester', sk: 'stockport'
}

const normalizePostcode = (value) => (value || '').toUpperCase().replace(/[^A-Z0-9]/g, '')

// Split an outward code into its letters and district number, ignoring the
// last three characters of a full postcode (the inward part).
const outwardLetters = (postcode) => {
  const norm = normalizePostcode(postcode).toLowerCase()
  const outward = norm.length > 3 ? norm.slice(0, -3) : norm
  const letters = outward.match(/^[a-z]+/)?.[0] || ''
  const digit = outward.match(/\d/)?.[0] || ''
  return { outward, letters, digit }
}

export const isInLondon = (postcode) => {
  const norm = normalizePostcode(postcode).toLowerCase()
  if (!norm) return true
  const { outward } = outwardLetters(postcode)
  // Outer London areas are two-letter and unambiguous.
  if (LONDON_OUTER.some((code) => outward.startsWith(code))) return true
  // Inner London areas are single letters, e.g. N16, SE8, W2, EC1.
  return LONDON_AREA_CODES.some(
    (code) => code.length === 1 && outward.startsWith(code) && /^[0-9]/.test(outward.slice(1))
  ) || LONDON_AREA_CODES.some(
    (code) => code.length > 1 && outward.startsWith(code) && /^[0-9]/.test(outward.slice(code.length))
  )
}

const hubForPostcode = (postcode) => {
  if (!normalizePostcode(postcode)) return null
  if (isInLondon(postcode)) return 'london'
  const { letters, digit } = outwardLetters(postcode)
  if (!letters) return null

  // Two-letter areas first (LS1, BS3, CV2...).
  if (letters.length >= 2 && POSTCODE_TO_HUB[letters.slice(0, 2)]) {
    return POSTCODE_TO_HUB[letters.slice(0, 2)]
  }

  // One-letter areas: a bare name only counts when it is not a London prefix
  // and a digit follows ("M1", "B1", "S2").
  if (letters.length === 1 && digit && POSTCODE_TO_HUB[letters]) {
    return POSTCODE_TO_HUB[letters]
  }
  return null
}

const haversineMiles = (a, b) => {
  const toRad = (deg) => (deg * Math.PI) / 180
  const R = 3958.8
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2
  return 2 * R * Math.asin(Math.sqrt(h))
}

/**
 * Approximate road distance. Replace with Google Distance Matrix when
 * API credentials are provided (see plan section 2 / A).
 */
export const estimateDistanceMiles = (fromPostcode, toPostcode, euDestination = false) => {
  if (euDestination) return 420
  if (!fromPostcode || !toPostcode) return 0
  const fromHub = hubForPostcode(fromPostcode)
  const toHub = hubForPostcode(toPostcode)
  if (!fromHub || !toHub || fromHub === toHub) return isInLondon(fromPostcode) && isInLondon(toPostcode) ? 8 : 12
  const straight = haversineMiles(UK_HUBS[fromHub], UK_HUBS[toHub])
  return Math.round(straight * 1.25)
}

export const floorMultiplier = (floor, hasLift) => {
  if (floor === 'ground' || !floor) return 1
  const levels = floor === '4+' ? 4 : Number(floor)
  return hasLift ? 1 + 0.04 * levels : 1 + 0.12 * levels
}

export const getItemsVolume = (items) =>
  Object.entries(items || {}).reduce(
    (sum, [id, qty]) => sum + (itemById[id]?.volume_m3 || 0) * (qty || 0),
    0
  )

export const getItemsLoadMins = (items) =>
  Object.entries(items || {}).reduce((sum, [id, qty]) => {
    const item = itemById[id]
    if (!item) return sum
    return sum + (item.load_time_mins + item.dismantle_mins / 2) * (qty || 0)
  }, 0)

export const getQuickPreset = (id) => inventoryConfig.quick_presets.find((p) => p.id === id)

/**
 * Core estimator. Implements the formula from calculator.md section 3,
 * with the extra stops / storage / travel-in-van options from step 4.
 */
export const calculateQuote = (state) => {
  const pricing = inventoryConfig.pricing
  const vanCapacity = inventoryConfig.meta.luton_van_capacity_m3

  const route = state.route || {}
  const extras = state.extras || {}
  const inventory = state.inventory || {}
  const items = inventory.items || {}
  const volumeM3 = Number(getItemsVolume(items)) || 0
  const loadMins = Number(getItemsLoadMins(items)) || 0

  const isPackingOnly = state.service === 'packing'
  const distanceMiles = isPackingOnly
    ? 0
    : estimateDistanceMiles(route.from, route.to, route.euDestination)

  const fromMultiplier =
    floorMultiplier(route.fromFloor, route.fromLift) *
    (parkingOptions.find((p) => p.value === route.fromParking)?.multiplier || 1)
  const toMultiplier =
    floorMultiplier(route.toFloor, route.toLift) *
    (parkingOptions.find((p) => p.value === route.toParking)?.multiplier || 1)

  const extraStops = Math.max(0, Number(route.extraStops) || 0)
  const assemblyUnits = Math.max(0, Number(extras.assemblyUnits) || 0)

  // Crew and vehicle recommendation. A quick preset carries its own
  // estimated volume, so trust it until the user edits the items.
  const preset = inventory.preset ? getQuickPreset(inventory.preset) : null
  const effectiveVolume = preset
    ? Math.max(volumeM3, Number(preset.estimated_volume_m3) || 0)
    : volumeM3

  const computedMovers = effectiveVolume <= 10 ? 1 : effectiveVolume <= 35 ? 2 : 3
  const movers = preset
    ? Math.max(computedMovers, Number(preset.recommended_movers) || 1)
    : computedMovers

  // One Luton holds 18.5 m3. Two vans are only loaded for a big home;
  // up to a full extra load a single van makes a second trip.
  const computedVans =
    effectiveVolume <= vanCapacity * 2 ? 1 : Math.ceil(effectiveVolume / (vanCapacity * 1.5))
  const vans = Math.max(1, computedVans)

  // Base work from the inventory, split into loading and unloading.
  // load_time_mins is the total effort, so it is shared across the crew.
  const loadHours = (loadMins / 60) * fromMultiplier
  const unloadHours = (loadMins / 60) * 0.55 * toMultiplier
  const driveHours = isPackingOnly ? 0 : distanceMiles / 30 + 0.5
  // EU runs add ferry/customs time on top of the drive.
  const euHours = route.euDestination ? 2 : 0
  const onSiteHours =
    (loadHours + unloadHours) / Math.max(1, movers) +
    extraStops * 0.75 +
    assemblyUnits * 0.3
  const estHours = Math.max(1.5, onSiteHours + driveHours + euHours)

  // Hourly rate for the crew
  const baseHourly =
    movers <= 1
      ? pricing.base_hourly_1_mover
      : pricing.base_hourly_2_movers + (movers - 2) * pricing.extra_mover_rate
  const minHours =
    movers <= 1 ? pricing.min_hours_1_mover : pricing.min_hours_2_movers
  const labourHours = Math.max(minHours, estHours)
  const labour = labourHours * baseHourly
  const extraVan = (vans - 1) * pricing.extra_van_rate * labourHours

  // With no inventory there is nothing to price yet. Report it rather than
  // showing the minimum labour charge, which reads as a real quote.
  const hasItems = volumeM3 > 0

  // Distance: first 10 miles free for London moves
  const freeMiles = isInLondon(route.from) && !route.euDestination ? pricing.distance_free_miles : 0
  const chargeableMiles = isPackingOnly ? 0 : Math.max(0, distanceMiles - freeMiles)
  const distanceFee = Math.round(chargeableMiles * pricing.distance_rate_uk)
  const euCustoms = route.euDestination ? pricing.eu_customs_base : 0

  // Packing options
  let packingFee = 0
  if (extras.packing === 'fragile') packingFee = pricing.packing_fragile_flat
  if (extras.packing === 'full') packingFee = Math.round(volumeM3 * pricing.packing_full_volume_rate)
  const materialsFee =
    extras.materials
      ? Math.max(
        pricing.materials_min,
        Math.round(volumeM3 * pricing.materials_rate_per_volume_m3)
      )
      : 0

  // Small on-site services
  const travelFee = extras.travelInVan ? pricing.travel_in_van_flat : 0
  const storageFee = extras.storage ? pricing.storage_flat * (Number(extras.storageDays) || 1) : 0
  const stopsTotal = extraStops * pricing.extra_stop_flat

  const subtotal = labour + extraVan + distanceFee + euCustoms + packingFee + materialsFee + stopsTotal
  const total = hasItems ? subtotal + travelFee + storageFee : 0

  // Fixed price covers uncertainty; hourly estimate is narrower.
  const spread = isPackingOnly ? 0.05 : distanceMiles > 60 ? 0.12 : 0.08
  const low = Math.round(total * (1 - spread / 2))
  const high = Math.round(total * (1 + spread / 2))

  const fixedPrice = isPackingOnly || distanceMiles > 60
    ? Math.round(high * 1.05)
    : Math.round(high)

  return {
    hasItems,
    volumeM3: Math.round(effectiveVolume * 10) / 10,
    loadMins: Math.round(loadMins),
    estHours: Math.round(estHours * 10) / 10,
    distanceMiles,
    movers,
    vans,
    vanLabel: isPackingOnly
      ? 'No transport'
      : vans > 1
        ? `${vans} Luton Vans`
        : 'Luton Van',
    extraRunNote:
      vans === 1 && !isPackingOnly && effectiveVolume > vanCapacity && effectiveVolume <= vanCapacity * 2
        ? `2 trips (${Math.max(1, Math.ceil(effectiveVolume / vanCapacity))} loads)`
        : '',
    labourHours: Math.round(labourHours * 10) / 10,
    labour,
    extraVan,
    distanceFee,
    euCustoms,
    packingFee,
    materialsFee,
    stopsTotal,
    travelFee,
    storageFee,
    subtotal,
    low,
    high,
    fixedPrice,
    total
  }
}

export const formatMoney = (value) => {
  const amount = Number.isFinite(Number(value)) ? Math.round(Number(value)) : 0
  return `${inventoryConfig.pricing.currency_symbol}${amount.toLocaleString('en-GB')}`
}

export const crewLabel = (quote) => {
  if (!quote) return ''
  const movers = Number(quote.movers) || 1
  const label = quote.vanLabel || 'Luton Van'
  const crew = `${movers} Mover${movers > 1 ? 's' : ''}`
  return label === 'No transport' ? crew : `${crew} + ${label}`
}
