// Existing Academic Hub visualization contract: [title, parameter label, min, max, step, initial, xmin, xmax, ymin, ymax, fn, xlabel, ylabel, explanation].
import {planeWall} from './models.mjs';
export const visualizations=[
 ['Conduction through a source-free plane wall','Conductivity k (W/m·K)',0.2,2,0.1,0.8,0.01,0.2,0,8000,
  (L,k)=>planeWall(0,L,k,340,300).flux,'Wall thickness L (m)','Heat flux (W/m²)',
  'Fixed face temperatures 340 K and 300 K. The steady one-dimensional model is q″=40k/L. Higher conductivity raises flux linearly; doubling thickness halves it. Assumptions: uniform isotropic k, no internal generation, negligible edge leakage, fixed face temperatures. The plot excludes L=0, where this ideal model is singular.']
];
export const artifactSpecs=[{id:'aml2080-foundations-wall-explorer',chapterId:'aml2080-foundations',type:'shared-plot',parameter:{name:'k',units:'W/(m·K)',min:0.2,max:2},x:{name:'L',units:'m',min:0.01,max:0.2},output:{name:'q″',units:'W/m²'},model:'q″=k(340−300)/L',assumptions:'Steady, 1-D, constant k, no generation, fixed surface temperatures',expected:'Inverse with thickness; linear in k.',status:'implemented; runtime browser verification pending'}];
