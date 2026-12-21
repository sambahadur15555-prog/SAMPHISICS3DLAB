import { pendulumLab } from './mechanics/pendulum.js';
import { projectileLab } from './mechanics/projectile.js';
import { vectors3dLab } from './mechanics/vectors3d.js';
import { friction3dLab } from './mechanics/friction3d.js';
import { conicalPendulum3dLab } from './mechanics/conicalPendulum3d.js';
import { hooke3dLab } from './mechanics/hooke3d.js';
import { flywheel3dLab } from './mechanics/flywheel3d.js';
import { banking3dLab } from './mechanics/banking3d.js';
import { idealGas3dLab } from './thermo/idealGas3d.js';
import { thermalExpansion3dLab } from './thermo/thermalExpansion3d.js';
import { calorimetry3dLab } from './thermo/calorimetry3d.js';
import { conduction3dLab } from './thermo/conduction3d.js';
import { capacitor3dLab } from './electricity/capacitor3d.js';
import { dcCircuit3dLab } from './electricity/dcCircuit3d.js';
import { electricField3dLab } from './electricity/electricField3d.js';
import { wheatstone3dLab } from './electricity/wheatstone3d.js';
import { meterBridge3dLab } from './electricity/meterBridge3d.js';
import { rlcCircuit3dLab } from './electricity/rlcCircuit3d.js';
import { magneticField3dLab } from './electricity/magneticField3d.js';
import { faraday3dLab } from './electricity/faraday3d.js';
import { potentiometer3dLab } from './electricity/potentiometer3d.js';
import { mirror3dLab } from './optics/mirror3d.js';
import { lens3dLab } from './optics/lens3d.js';
import { prism3dLab } from './optics/prism3d.js';
import { refraction3dLab } from './optics/refraction3d.js';
import { standingWave3dLab } from './waves/standingWave3d.js';
import { doubleSlit3dLab } from './waves/doubleSlit3d.js';
import { doppler3dLab } from './waves/doppler3d.js';
import { beats3dLab } from './waves/beats3d.js';
import { photoelectric3dLab } from './modern/photoelectric3d.js';
import { radioactive3dLab } from './modern/radioactive3d.js';
import { bohrAtom3dLab } from './modern/bohrAtom3d.js';
import { deBroglie3dLab } from './modern/deBroglie3d.js';

export const LAB_CATALOG = [
  { lab: pendulumLab, apparatus: ['Retort stand', 'String', 'Bob', 'Stopwatch'] },
  { lab: projectileLab, apparatus: ['3D launcher', 'Test sphere', 'Floor grid'] },
  { lab: vectors3dLab, apparatus: ['3D axes', 'Force arrows A & B', 'Resultant gauge'] },
  { lab: friction3dLab, apparatus: ['Inclined plane', 'Test block', 'Protractor'] },
  { lab: conicalPendulum3dLab, apparatus: ['Central stand', 'String & bob', 'Orbit ring'] },
  { lab: hooke3dLab, apparatus: ['Helical spring', 'Weights', 'Scale'] },
  { lab: flywheel3dLab, apparatus: ['Rotating disc', 'Axle', 'Radial markers'] },
  { lab: banking3dLab, apparatus: ['Banked track', 'Vehicle block', 'Protractor'] },
  { lab: idealGas3dLab, apparatus: ['Gas chamber', 'Piston', 'Thermometer'] },
  { lab: thermalExpansion3dLab, apparatus: ['Metal rod', 'Burner', 'Gauge'] },
  { lab: calorimetry3dLab, apparatus: ['Calorimeter', 'Liquid', 'Thermometer'] },
  { lab: conduction3dLab, apparatus: ['Hot/cold blocks', 'Metal bar', 'Sensors'] },
  { lab: capacitor3dLab, apparatus: ['Parallel plates', 'Dielectric slab', 'DC supply'] },
  { lab: dcCircuit3dLab, apparatus: ['DC source', 'Resistor', 'Ammeter'] },
  { lab: electricField3dLab, apparatus: ['Point charges', 'Field probe', 'Grid'] },
  { lab: wheatstone3dLab, apparatus: ['4-arm bridge', 'Galvanometer', 'Battery'] },
  { lab: meterBridge3dLab, apparatus: ['1m wire', 'Jockey', 'Resistance box'] },
  { lab: rlcCircuit3dLab, apparatus: ['Resistor', 'Inductor coil', 'Capacitor'] },
  { lab: magneticField3dLab, apparatus: ['Conductor', 'B-field loops', 'DC supply'] },
  { lab: faraday3dLab, apparatus: ['Solenoid coil', 'Bar magnet', 'EMF meter'] },
  { lab: potentiometer3dLab, apparatus: ['10m wire', 'Driver cell', 'Null jockey'] },
  { lab: mirror3dLab, apparatus: ['Curved mirror', 'Optical rail', 'Screen'] },
  { lab: lens3dLab, apparatus: ['3D lens', 'Optical rail', 'Image plane'] },
  { lab: prism3dLab, apparatus: ['Glass prism', 'White source', 'Spectrum screen'] },
  { lab: refraction3dLab, apparatus: ['Glass block', 'Laser source', 'Protractor'] },
  { lab: standingWave3dLab, apparatus: ['Vibrator', 'Stretched string', 'Bridge'] },
  { lab: doubleSlit3dLab, apparatus: ['Double slit', 'Laser source', 'Screen'] },
  { lab: doppler3dLab, apparatus: ['Moving source', 'Wavefront rings', 'Detector'] },
  { lab: beats3dLab, apparatus: ['Dual tuning forks', 'Mixer', 'Oscilloscope'] },
  { lab: photoelectric3dLab, apparatus: ['Vacuum tube', 'Cathode/Anode', 'UV lamp'] },
  { lab: radioactive3dLab, apparatus: ['Nuclei sample', 'Shielding', 'GM counter'] },
  { lab: bohrAtom3dLab, apparatus: ['Nucleus', 'Quantized shells', 'Electron'] },
  { lab: deBroglie3dLab, apparatus: ['Electron gun', 'Wave packet', 'Detector'] }
];

export const LABS = LAB_CATALOG.map(entry => entry.lab);
