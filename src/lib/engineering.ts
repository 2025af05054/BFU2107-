// Each family groups illustrative parts by process or application.
export type Family = {
  slug: string;
  title: string;
  summary: string;
  materials: string;
  groups: [string, string][];
  specify: string;
  check: string;
};

export const families: Family[] = [
  {
    slug: 'castings', title: 'Castings',
    summary: 'Pump housings, valve bodies and machine bases',
    materials: 'Grey iron, ductile iron (SG iron), carbon steel, stainless steel, aluminium, bronze',
    groups: [
      ['Sand casting', 'Pump housings, gearbox cases, machine beds, counterweights'],
      ['Investment casting', 'Impellers, valve bodies, levers, complex brackets'],
      ['Die casting', 'Motor covers, electrical enclosures, heat sinks'],
      ['Centrifugal casting', 'Bushes, sleeves, cylinder liners'],
    ],
    specify: 'Casting weight, wall thickness, machining allowance and annual volume',
    check: 'Agree on sample dimensions, material test reports and any leak or internal defect tests.',
  },
  {
    slug: 'forgings', title: 'Forgings',
    summary: 'Flanges, rings, crankshafts and forged blanks',
    materials: 'Carbon steel, alloy steel, stainless steel, aluminium, brass',
    groups: [
      ['Closed die', 'Connecting rods, yokes, clevises, hand tools'],
      ['Open die', 'Stepped shafts, blocks, discs, spindle blanks'],
      ['Rolled rings', 'Flange blanks, bearing rings, gear rims'],
    ],
    specify: 'Blank dimensions, finished weight, heat treatment and machining allowance',
    check: 'Request heat traceability, mechanical test results and an agreed inspection plan for internal defects.',
  },
  {
    slug: 'machining', title: 'CNC machining',
    summary: 'Precision shafts, turned fittings and milled blocks',
    materials: 'Carbon steel, stainless steel, aluminium, brass, bronze, cast iron',
    groups: [
      ['Turning', 'Shafts, pins, bushes, threaded fittings'],
      ['Milling', 'Hydraulic manifolds, mounting plates, fixtures, brackets'],
      ['Grinding and finishing', 'Bearing seats, guide rods, precision sleeves'],
    ],
    specify: 'Drawing revision, datums, critical tolerances and surface roughness',
    check: 'Identify the features to include on a first article report and agree on measurement methods.',
  },
  {
    slug: 'fabrication', title: 'Sheet metal & fabrication',
    summary: 'Laser-cut panels, welded frames and assemblies',
    materials: 'Mild steel, structural steel, stainless steel, aluminium, galvanised steel',
    groups: [
      ['Cutting and bending', 'Laser-cut profiles, folded panels, cabinets, enclosures'],
      ['Welded assemblies', 'Skids, machine frames, platforms, guards'],
      ['Stamping and pressing', 'Clips, washers, mounting brackets, drawn cups'],
    ],
    specify: 'Sheet thickness, bend radii, weld details, coating and assembly dimensions',
    check: 'Agree how to check welds, alignment, coating thickness and fit before packing.',
  },
  {
    slug: 'pumps-valves', title: 'Pumps & valves',
    summary: 'Complete units, flow control and replacement parts',
    materials: 'Cast iron, ductile iron, stainless steel, duplex steel, bronze',
    groups: [
      ['Pumps', 'Centrifugal pumps, submersible pumps, gear pumps'],
      ['Valves', 'Ball, gate, butterfly, check and globe valves'],
      ['Spares', 'Impellers, casings, stems, seats, seals, pump shafts'],
    ],
    specify: 'Fluid, temperature, flow, head or pressure, connections and power supply if applicable',
    check: 'Request performance curves or pressure test records as applicable. Confirm spare part compatibility.',
  },
  {
    slug: 'fasteners', title: 'Fasteners & fixings',
    summary: 'Bolts, nuts, studs and custom hardware',
    materials: 'Carbon steel, alloy steel, stainless steel, brass',
    groups: [
      ['Threaded fasteners', 'Hex bolts, socket screws, studs, threaded rods'],
      ['Mating hardware', 'Lock nuts, flange nuts, flat and spring washers'],
      ['Special fixings', 'U-bolts, anchor bolts, rivets, dowel pins'],
    ],
    specify: 'Standard, diameter, thread pitch, length, property class and coating',
    check: 'Confirm thread gauge results, lot identification, coating specification and pack quantities.',
  },
  {
    slug: 'transmission', title: 'Gears & transmission',
    summary: 'Gear sets, sprockets, pulleys and couplings',
    materials: 'Alloy steel, carbon steel, cast iron, bronze',
    groups: [
      ['Gearing', 'Spur gears, helical gears, bevel gears, worms and wheels'],
      ['Belt and chain drives', 'Timing pulleys, V-belt pulleys, sprockets'],
      ['Drive components', 'Splined shafts, hubs, couplings, keyways'],
    ],
    specify: 'Tooth profile or belt type, bore, speed, torque and hardness',
    check: 'Agree on tooth inspection, runout, bore fit and heat treatment records.',
  },
  {
    slug: 'pipes', title: 'Pipes & fittings',
    summary: 'Tubes, elbows, flanges and pipe assemblies',
    materials: 'Carbon steel, stainless steel, alloy steel, copper, brass',
    groups: [
      ['Pipe and tube', 'Seamless pipes, welded tubes, hollow sections'],
      ['Connections', 'Elbows, tees, reducers, threaded fittings, unions'],
      ['Flanges and assemblies', 'Weld neck flanges, blind flanges, pipe spools'],
    ],
    specify: 'Nominal size, wall thickness or schedule, rating, end preparation and lengths',
    check: 'Confirm heat numbers, marking, end protection and any required pressure or weld tests.',
  },
  {
    slug: 'metals', title: 'Metal stock',
    summary: 'Sheet, plate, bars and extruded profiles',
    materials: 'Mild steel, stainless steel, tool steel, aluminium, copper, brass, bronze',
    groups: [
      ['Flat products', 'Hot rolled plate, cold rolled sheet, strip, coil'],
      ['Long products', 'Round bars, hex bars, wire rod, flat bars'],
      ['Sections and extrusions', 'Angles, channels, beams, aluminium profiles'],
    ],
    specify: 'Grade and standard, condition, size tolerances, cut lengths and total weight',
    check: 'Request mill certificates, bundle identification, actual weights and surface protection details.',
  },
];
