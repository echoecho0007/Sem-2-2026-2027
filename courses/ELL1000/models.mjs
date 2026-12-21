// Offline model used by existing shared visualizations renderer. V in volts, R in kiloohms, result in milliamperes.
export function ohmicCurrent(v,r){if(!Number.isFinite(v)||!Number.isFinite(r)||r<=0)throw new RangeError("Finite voltage and positive resistance required");return v/r;}
export const visualizations=[['Ohmic I–V characteristic','Resistance (kΩ)',0.5,5,0.1,2,-3,3,-6,6,ohmicCurrent,'Voltage (V)','Current (mA)','Ideal virtual positive resistor. Change resistance: slope is 1/R; reversing voltage reverses current. No thermal or frequency effects.']];
