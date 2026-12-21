import {chapter} from './author.mjs';
export default chapter("daq",
"Holman 7e §§14.2–14.6, Ch. 4 signal conditioning; Nakra 4e §§5.1–5.7, 6.7–6.10, Ch. 20",
[
  [
    "chain",
    0,
    "Concept",
    "The DAQ system is part of the measuring instrument",
    "A data acquisition (DAQ) system converts a physical process into a record that can be analyzed. Begin with the sensor output, not the computer file. The complete chain may include primary sensing, electrical or optical conversion, amplification, offset correction, analog filtering, channel selection, sampling, quantization, code conversion, time stamping, transmission, storage, display and numerical scaling. Each stage can change what information survives. A plotted curve is a representation of this chain, not automatically the true physical waveform.\n\nAn analog signal is modeled as continuous in time and amplitude, though real noise and bandwidth are finite. Sampling discretizes time: x[n]=x(nT_s) for ideal uniform samples separated by T_s. Quantization discretizes amplitude by assigning a value or code to an interval of input. These are independent transformations. A sampled analog voltage can have continuous amplitude before quantization; an ADC typically combines timing and code conversion. A digital record stores finite codes, not an infinite-precision copy of the analog signal.\n\n$$\nT_s=1/f_s,\\qquad x[n]=x(nT_s).\n$$\n\nFor a sample rate f_s=2000 samples/s per channel, T_s=.0005 s. If four channels share one sequential converter operating at an aggregate 2000 conversions/s, the per-channel rate can instead be 500 samples/s under equal round-robin allocation. The word 'sample rate' is ambiguous unless the channel and converter convention are stated. Simultaneous sampling and sequential multiplexing are different architectures; switching or multiplexing can introduce time skew and settling requirements.\n\nFor uniform sampling of a sinusoid at frequency f, phase advance per sample is 2πf/f_s radians. If f_s=1000 Hz and f=100 Hz, there are ten samples per cycle and phase advance 36°. If f=900 Hz, there are fewer than two samples per original cycle and sampled values can resemble a low-frequency signal. Chapter 6 instrument dynamics and analog filtering are prerequisites: the input to sampling has already been shaped by sensor and conditioning bandwidth.\n\nA useful DAQ record stores channel identity, physical unit, raw code or voltage, calibration mapping, sample interval/timestamps, relevant reference information, acquisition settings and any flags for missing or saturated samples. Without this metadata, a list of numbers may not identify the measurand or time scale. Keep raw values and derived calibrated values distinct. Offline analysis should use local records and stated model assumptions, not silently correct observations to match theory."
  ],
  [
    "alias-proof",
    1,
    "Derivation",
    "Aliasing: two distinct continuous signals can give identical samples",
    "Consider a complex exponential e^{i2πft}. At uniform sample times n/f_s,\n\n$$\ne^{i2\\pi(f+k f_s)n/f_s}=e^{i2\\pi fn/f_s}e^{i2\\pi kn}=e^{i2\\pi fn/f_s}\n$$\n\nfor any integer k, because e^{i2πkn}=1. Frequencies separated by an integer multiple of the sample rate are indistinguishable from ideal sample values alone. For a real cosine, cos(−θ)=cosθ, so positive and negative frequency folding adds another ambiguity. A convenient alias frequency in the principal interval [0,f_s/2] is\n\n$$\nf_a=\\left|f-f_s\\operatorname{round}(f/f_s)\\right|.\n$$\n\nAt exact half-integer ratios either nearest integer gives the same absolute fold. This formula describes the folded frequency of a real sinusoid, not its phase or amplitude for arbitrary sampled signals. A sine may acquire a sign reversal; a phase offset also changes representation.\n\nExample: f_s=1000 Hz and real cosine f=900 Hz. Since 900−1000=−100, samples equal those of a 100 Hz cosine. At n=0 both are 1; at n=1 cos(1.8π)=cos(.2π)≈.8090. No digital filter can decide from these identical samples whether the original was 100 or 900 Hz. If both are present, their contributions can add or cancel at sampled instants depending on phases.\n\nAt f=f_s a cosine with zero initial phase gives constant samples 1, appearing as DC. At f=f_s/2, cos(πn)=(-1)^n, while sin(πn)=0 for every n. Thus equality at twice frequency is a delicate edge case: a sinusoid with unsuitable phase can be lost entirely. The practical ideal sampling condition is f_s>2 f_max for a strictly band-limited signal whose highest relevant frequency is below half the sample rate.\n\nThe Nyquist–Shannon reconstruction statement assumes exact uniform sampling of a band-limited continuous signal and an ideal reconstruction process. It does not mean that every arbitrary waveform sampled above twice its dominant frequency is recovered accurately. A sharp transient contains a range of frequencies; noise or interference above the Nyquist band can also fold into the measured band. Real analog filters have transition bands, so sample-rate choice must leave margin. This theorem is background for acquisition reasoning; a full Fourier-series proof is supplementary.\n\nThe aliasing explorer varies a synthetic input frequency relative to a fixed sample rate. Observe the discrete sequence, especially when input frequency moves from below to above half the rate. The folded waveform is not a newly generated low-frequency physical motion; it is ambiguity created by sampling."
  ],
  [
    "filter",
    1,
    "Concept",
    "Anti-alias filtering, timing jitter and multiplexed channels",
    "Aliasing must be addressed before sampling because samples that are mathematically identical cannot be separated afterward without additional information. An analog anti-alias filter attenuates components above the frequency band intended for acquisition. Its transition band must fit between the useful signal band and frequencies that would alias undesirably. A first-order low-pass has magnitude [1+(ωτ)²]^{-1/2}; it does not abruptly eliminate everything above cutoff. Higher-order filters can offer steeper attenuation but introduce amplitude/phase and transient behavior. The suitable specification depends on the signal, noise and permitted distortion.\n\nConsider a conceptual signal of interest up to 100 Hz with a potential high-frequency component near 900 Hz. At 1000 samples/s, the 900 Hz component aliases to 100 Hz. If an analog filter attenuates it before sampling, the unwanted aliased component is reduced, but the filter may also attenuate and phase-shift the true 100 Hz component. Choose passband and stopband requirements together. Digital smoothing after acquisition cannot reconstruct which 100 Hz contribution was genuine if they have already become indistinguishable.\n\nTiming errors also matter. If the intended sample time t has small deviation δt, Taylor expand x(t+δt)≈x(t)+x'(t)δt. For a sinusoid A sin(2πft), slope magnitude can reach 2πfA, so maximum first-order amplitude error magnitude from a bounded timing deviation is approximately 2πfA|δt|. At higher frequencies the same jitter produces larger measurement errors.\n\n$$\n\\delta x\\approx \\dot x(t)\\delta t.\n$$\n\nSynthetic example: amplitude 2 V, f=500 Hz, timing deviation 1 μs. The maximum first-order error is 2π×500×2×10⁻⁶≈.00628 V. This is a bound under the small-jitter sinusoidal model, not a standard deviation unless timing statistics and phase assumptions are provided.\n\nSequential channels can have deterministic sample-time skew. If two synchronous physical sinusoids at frequency f are sampled Δt apart, their apparent phase difference includes 2πfΔt. At f=100 Hz, Δt=.5 ms corresponds to 18°. This can distort inferred phase, covariance or average mechanical power (Chapter 8). Preserve channel-specific timing and distinguish simultaneous sampling from multiplexed acquisition. A high aggregate rate does not guarantee negligible skew for every channel.\n\nThe conceptual DAQ illustrations show signal conditioning before the sample/convert stage, followed by digital processing. Physical electrical connections and laboratory acquisition settings must follow instructor-approved apparatus and procedures; the examples here are mathematical demonstrations."
  ],
  [
    "quantize",
    2,
    "Derivation",
    "Amplitude quantization: code bins, resolution and error",
    "An ideal N-bit converter can represent 2^N distinct codes. Let its full-scale input interval be [V_min,V_max) of span V_FS=V_max−V_min. For an ideal uniform bin model, code width Δ=V_FS/2^N. A lower-edge code assignment maps x to k=floor((x−V_min)/Δ), clipped to valid codes. A reconstruction representative may use a bin midpoint or an endpoint convention. The code itself is not a voltage until the decoding convention is stated.\n\nFor a bin-midpoint reconstruction, the ideal interior quantization error lies between −Δ/2 and +Δ/2. A floor reconstruction instead has an asymmetric error interval of length Δ, with a different mean. Do not mix the ideal rounding bound with a lower-edge reconstruction that has nonzero bias. Some converter specifications quote endpoint scaling V_FS/(2^N−1), reflecting an endpoint convention rather than the uniform-bin width; follow the problem or instrument definition.\n\nIf the centered quantization error can be modeled as uniform on [−Δ/2,Δ/2], its expected value is zero and standard uncertainty is Δ/√12 (derive by integrating e²/Δ). This model is often useful when input varies sufficiently relative to code width and quantization errors are not strongly correlated with the signal. A constant input may give the same code forever; averaging identical quantized values does not magically recover fractional-code information. Saturation at the range endpoints is a separate error mechanism and can be much larger.\n\n$$\nL=2^N,\\qquad \\Delta=\\frac{V_{\\rm FS}}{L},\\qquad u_q=\\frac{\\Delta}{\\sqrt{12}}.\n$$\n\nExample: ideal 12-bit converter over −5 to +5 V, V_FS=10 V. Δ=10/4096≈.0024414 V. Midpoint rounding bound ≈1.2207 mV and uniform-model standard uncertainty ≈.7048 mV. A signal amplifier of gain 20 refers the nominal bin width back to its input as .12207 mV if it is linear and unsaturated. With gain 20, a ±.3 V input would demand ±6 V at converter input and clip; the better nominal input resolution is meaningless over that entire range. Choose an appropriate validated range and gain.\n\nTo choose bit depth for a desired nominal width Δ_req, require 2^N≥V_FS/Δ_req, so N≥ceil(log₂(V_FS/Δ_req)). For 0–2 V and target ≤1 mV, ratio 2000, log₂≈10.966, so at least 11 ideal bits. This is a resolution requirement only, not a guarantee of total accuracy. Real gain, offset, reference, noise, integral nonlinearity and missing codes may reduce effective performance.\n\nThe staircase simulation uses a lower-edge code convention and clearly shows saturation at the highest code. Compare the number of distinct levels as N increases. The separately plotted centered-error model represents a midpoint reconstruction. Be explicit about this distinction in exams."
  ],
  [
    "architectures",
    2,
    "Concept",
    "ADC and DAC principles without treating every converter as identical",
    "A flash ADC compares an analog input simultaneously with a set of thresholds. An ideal N-bit flash architecture uses 2^N−1 comparator thresholds to distinguish 2^N intervals, followed by encoding. This provides fast conversion in principle but comparator count grows exponentially with N. A successive-approximation (SAR) converter performs a sequence of comparisons against internal trial levels, using a digital-to-analog conversion and comparator to narrow the interval. Its conceptual operation resembles binary search; each comparison resolves a bit decision under the ideal settling and reference model.\n\nFor a normalized 3-bit interval [0,1), suppose ideal input x=.70. The first binary comparison tests .5; input is above it, so keep the upper half. Next tests .75; input below, keep [.5,.75). Next tests .625; input above, keep [.625,.75). This yields code 5 (binary 101) under lower-edge bin assignment, because floor(.70×8)=5. The decoded midpoint representative would be .6875. This is an educational algorithm on numbers, not practical circuit construction.\n\nAn integrating converter compares accumulated signal behavior against a reference over time. A conceptual dual-slope idealization integrates an unknown input over fixed interval T₁, then a known opposite reference until the integral returns to zero. If both slopes are proportional to input voltage through the same integrator coefficient, equality of accumulated areas gives\n\n$$\n|V_{\\rm in}|T_1=|V_{\\rm ref}|T_2,\\qquad |V_{\\rm in}|=|V_{\\rm ref}|T_2/T_1.\n$$\n\nThe method trades conversion time for useful averaging and can reject certain periodic interference under appropriate integration intervals. Real reference stability, clock, integrator and saturation limitations remain. Oversampling and noise-shaping architectures can improve in-band performance under specified filtering and noise models; detailed converter design is supplementary.\n\nA DAC maps a digital code to an analog output according to its transfer characteristic. For an ideal code k and specified reference scaling, output may be V_min+kΔ under an endpoint/lower-edge convention. A sample-and-hold output remains constant between updates; reconstruction filtering may be needed for a desired continuous waveform. Digital-to-analog conversion cannot restore information lost during an earlier sampling or quantization step. ADC and DAC resolution, linearity, settling and reference are distinct specifications.\n\nThe nominal bit count describes possible code states. Differential nonlinearity measures deviation of actual code-bin width from ideal width, and integral nonlinearity describes deviation of transfer characteristic from a stated reference line. Offset and gain errors shift or scale the characteristic. Effective resolution in the presence of noise can be worse than nominal bits. Formal ENOB and spectral converter metrics are supplementary. For core AML2060, understand conversion principles, resolution, sampling and the measurement chain."
  ],
  [
    "throughput",
    3,
    "Worked example",
    "From converter codes to calibrated engineering data",
    "Suppose a synthetic displacement sensor has forward calibration V_s=.20+.10x with x in mm and voltage in V over x∈[0,10]. A conditioning stage maps V_c=2V_s. An ideal 12-bit converter uses a uniform interval [0,4) V. Nominal bin width Δ=4/4096=.0009765625 V. At x=5 mm the true model gives V_s=.70 V and V_c=1.40 V. Lower-edge code k=floor(1.40/Δ)=1433. Decoding the midpoint gives V̂_c=(1433+.5)Δ≈1.3999023 V. Undo conditioning and sensor calibration:\n\n$$\n\\hat x=\\frac{\\hat V_c/2-.20}{.10}\\approx4.999512\\ {\\rm mm}.\n$$\n\nThe input-referred nominal displacement step is Δ/(2×.10)=.0048828 mm; ideal midpoint quantization bound .0024414 mm. Under a uniform independent quantization model, standard uncertainty contribution is .0014095 mm. A sensor calibration standard uncertainty of .02 mm would dominate. The example shows how the entire chain's sensitivity is needed; simply quoting 12 bits does not quantify engineering displacement uncertainty.\n\nNow consider data throughput. If M channels each sample at f_s samples/s and each sample occupies b bytes in storage, raw payload rate R=M f_s b bytes/s. Bit depth and stored byte count differ: a 12-bit ADC may store each code in 16 bits, or 2 bytes; timestamp and metadata add overhead. For six channels at 2000 samples/s/channel and 2 bytes/sample, payload is 24000 bytes/s; one minute is 1.44 MB in decimal units, before overhead. If timestamps are stored separately per sample or per scan, the total changes. Specify units (MB versus MiB) when relevant.\n\nFor an acquisition interval of duration T, approximate per-channel sample count f_sT under a stated convention. Including both endpoints can give one extra sample; the stored timestamps resolve the convention. Missing samples or dropped packets require flags or explicit gaps. Treating irregularly spaced samples as perfectly uniform can distort derived rates, numerical integrals and spectra. A graphical line connecting values may hide gaps if the time axis is not respected.\n\nA defensible record contains raw codes or uncorrected voltages, calibration coefficients and their version, channel labels, units, timestamps or sample interval, flags for clipping/missing data and analysis settings. Exporting derived values alone loses the ability to reproduce corrections. The Academic Hub workspace accepts numeric paired CSV for offline statistical analysis; complex multi-channel time-series processing remains a separate task unless implemented and verified."
  ],
  [
    "final",
    3,
    "Exam tip",
    "Design the acquisition chain from the intended measurement",
    "Work backward from the information needed: physical quantity, range, uncertainty, relevant frequency content, time synchronization and record duration. Choose a calibrated sensor and appropriate conditioning model, ensure converter input remains within range, choose nominal quantization resolution, and assess analog bandwidth and sampling assumptions. Record reference and timing metadata. Then interpret data with the same model and units used during acquisition.\n\nExample: a synthetic signal has useful content up to 80 Hz and potential noise at higher frequencies. A nominal 160 Hz sample rate is not a robust choice at the edge of the ideal theorem. A higher rate with a justified analog anti-alias filter and suitable transition band may be needed. The exact rate depends on required passband distortion and stopband attenuation, not a universal multiplier. If the input is a transient, the required time resolution may impose additional constraints. This is conceptual design reasoning, not a physical instrument-setting instruction.\n\nExamination traps: confusing aggregate and per-channel rate; using f_s/2 as the sample interval; calculating 2N instead of 2^N levels; using full-scale maximum instead of span in a bipolar converter; treating one code step as total uncertainty; ignoring saturation after gain; assuming a digital filter reverses aliasing; mixing bytes with bits in storage estimates; ignoring timestamp skew when comparing channels. State the bin convention and appropriate quantization-error model.\n\nA final conceptual comparison: an ideal continuous-time sensor with very high sensitivity but a slow response cannot provide accurate fast measurements merely because the converter has many bits. Conversely a fast sensor with a coarse or saturated ADC can lose amplitude information. A measurement system is as useful as its validated end-to-end response. This ties together the entire course: measurand definition, calibration, uncertainty, statistical reasoning, regression, dynamics, transduction, physical measurement, experiment design and digital acquisition.\n\nThe simulations and examples use deterministic synthetic signals and numerical models. Laboratory sessions and actual equipment configurations remain governed by official instructor-approved procedures. The course's exact experiment list has not been supplied, so no specific experiment is presented as official."
  ]
],
[
  [
    "alias",
    "Folded real sinusoidal alias frequency",
    "f_a=|f-f_s\\operatorname{round}(f/f_s)|",
    "f original frequency, fs sample rate",
    "Hz",
    "uniform sampling of real sinusoid; frequency only",
    "900 Hz at fs=1000 gives 100 Hz"
  ],
  [
    "nyquist",
    "Ideal strict sampling condition",
    "f_s>2f_{\\max}",
    "fmax upper band limit of interest",
    "Hz",
    "ideal band-limited reconstruction with practical margin",
    "80 Hz band needs >160 Hz ideally"
  ],
  [
    "jitter",
    "First-order timing-induced error",
    "\\delta x\\approx \\dot x(t)\\delta t",
    "δt timing error; x' signal slope",
    "signal units",
    "small timing perturbation",
    "sinusoid peak slope 2πfA"
  ],
  [
    "skew",
    "Phase error from channel time skew",
    "\\Delta\\phi=2\\pi f\\Delta t",
    "f sinusoid frequency; Δt time skew",
    "rad",
    "synchronous sinusoidal components",
    "100 Hz×.5 ms gives 18°"
  ],
  [
    "bitdepth",
    "Minimum ideal bit count",
    "N\\ge\\lceil\\log_2(V_{\\rm FS}/\\Delta_{\\rm req})\\rceil",
    "VFS span; Δreq maximum bin width",
    "bits",
    "uniform ideal bins; positive span and target",
    "2 V / 1 mV requires 11 bits"
  ],
  [
    "decode",
    "Midpoint code reconstruction",
    "\\hat V=V_{\\min}+(k+\\tfrac12)\\Delta",
    "k zero-based bin index; Δ bin width",
    "V",
    "ideal uniform midpoint convention",
    "k=3,Δ=.1,Vmin=0 gives .35 V"
  ],
  [
    "dual-slope",
    "Ideal dual-slope conversion relation",
    "|V_{\\rm in}|=|V_{\\rm ref}|T_2/T_1",
    "T1 integration duration; T2 reference-return duration",
    "V",
    "ideal equal integrator coefficient; sign handled separately",
    "Vref=1,T2/T1=.6 gives .6 V magnitude"
  ],
  [
    "input-step",
    "Engineering input-referred nominal increment",
    "\\Delta_x=\\Delta_V/|Gb|",
    "G conditioning gain; b sensor sensitivity",
    "input units",
    "linear nonzero chain sensitivity; no clipping",
    "ΔV=.001 V,G=2,b=.1 V/mm gives .005 mm"
  ],
  [
    "storage",
    "Raw acquisition payload",
    "B=Mf_sbt",
    "M channels, fs per-channel rate, b stored bytes/sample, t seconds",
    "bytes",
    "uniform rate; no overhead",
    "6×2000×2×60=1.44 MB decimal"
  ]
],
[
  [
    "alias-proof",
    "Proof",
    "Advanced",
    7,
    "Prove two complex sinusoids separated by k fs have identical ideal samples. Why can a digital filter not generally resolve the original frequency?",
    "Evaluate at n/fs.",
    "Factor e^(i2πkn)=1 for integer n,k. Their entire sequences coincide, so any deterministic operation on that sequence gives the same output. Extra analog information or prior band limitation is needed."
  ],
  [
    "alias",
    "Numerical",
    "Intermediate",
    5,
    "A real cosine of 1350 Hz is sampled at 1000 Hz. Find principal alias frequency; compare 650 Hz.",
    "Fold into [0,500].",
    "1350−1000=350 Hz. 650−1000=−350 Hz, so real cosine also folds to 350 Hz (phase convention can differ)."
  ],
  [
    "edge",
    "Conceptual",
    "Advanced",
    6,
    "At f=fs/2 why can a sine with zero initial phase be completely missed?",
    "Evaluate sin(πn).",
    "Every sample sin(πn)=0; cosine at same frequency gives alternating ±1. Equality at the Nyquist boundary is phase-sensitive; strict band-limit margin is required."
  ],
  [
    "filter",
    "Conceptual",
    "Intermediate",
    5,
    "Why must anti-alias filtering occur before the ADC rather than only digitally afterward?",
    "Consider two signals yielding identical samples.",
    "Out-of-band content can fold into in-band frequencies and become indistinguishable from genuine signal. Analog attenuation before sampling reduces it; digital filtering cannot generally undo identical-sequence ambiguity."
  ],
  [
    "skew",
    "Numerical",
    "Intermediate",
    6,
    "Channels sampled .25 ms apart measure a 200 Hz sinusoid. Find apparent phase offset due solely to timing.",
    "Use 2πfΔt.",
    "Phase=2π×200×.00025=.1π rad=18°. Sign depends on which channel is delayed."
  ],
  [
    "resolution",
    "Numerical",
    "Intermediate",
    6,
    "An ideal 10-bit ADC spans −2 to +2 V. Find nominal bin width and centered uniform standard uncertainty.",
    "Use full span 4 V, not upper endpoint.",
    "Δ=4/1024=.00390625 V. u=Δ/√12=.0011276 V, under ideal centered uniform model; not total accuracy."
  ],
  [
    "bits",
    "Numerical",
    "Intermediate",
    5,
    "A 0–5 V ideal converter must have nominal bin width at most .5 mV. Find minimum bits.",
    "2^N≥10000.",
    "2^13=8192 too small, 2^14=16384 sufficient; N=14."
  ],
  [
    "sar",
    "Experimental interpretation",
    "Intermediate",
    5,
    "For normalized 4-bit uniform bins and input .62, find ideal lower-edge code and midpoint reconstruction.",
    "floor(16x), then (k+.5)/16.",
    "floor(9.92)=9 (1001 binary); midpoint=9.5/16=.59375; signed reconstruction error −.02625, within half bin .03125."
  ],
  [
    "dual",
    "Derivation",
    "Advanced",
    6,
    "Derive ideal dual-slope voltage ratio from equal accumulated integrator areas.",
    "Unknown integral over T1 cancelled by known opposite reference over T2.",
    "Same integrator coefficient gives |Vin|T1=|Vref|T2, hence |Vin|=|Vref|T2/T1. Assumes stable reference and ideal integration; sign separately determined."
  ],
  [
    "chain",
    "Numerical",
    "Advanced",
    8,
    "Sensor V=.1+.05x (V, mm), conditioning gain 4, 12-bit ADC span 4 V. Compute input-referred bin width and estimate x from decoded converter voltage 1.2 V.",
    "Invert gain then sensor; divide ADC width by total sensitivity.",
    "Sensor voltage .3 V, x=(.3−.1)/.05=4 mm. ΔV=4/4096=.00097656 V, total sensitivity .2 V/mm, Δx=.0048828 mm. Assumes valid range and no clipping."
  ],
  [
    "storage",
    "Numerical",
    "Intermediate",
    5,
    "Eight channels at 500 samples/s/channel, stored 4 bytes/sample for 90 s. Calculate payload and explain why actual file may be larger.",
    "Multiply M fs b t.",
    "8×500×4×90=1,440,000 bytes=1.44 MB decimal. Timestamps, headers, encoding and metadata add overhead."
  ],
  [
    "integrated",
    "Engineering application",
    "Advanced",
    8,
    "A fast signal must be compared across two channels; explain how sensor dynamics, analog filter, sampling, skew and converter range can each corrupt comparison.",
    "Trace the full chain and distinguish amplitude, phase and information loss.",
    "Sensor and filter change gain/phase; insufficient rate aliases out-of-band content; sequential timing creates phase skew; saturation clips amplitude; quantization adds limited amplitude resolution. Validate calibration/bandwidth/timing and preserve raw records, flags and metadata."
  ]
],
[[1,"Aliasing frequency folding","Sample rate (Hz)",500,1500,50,1000,0,2000,0,750,(f,a)=>Math.abs(f-a*Math.round(f/a)),"Original sinusoidal frequency (Hz)","Principal alias frequency (Hz)","Ideal uniform sampling. The folding pattern repeats every fs; frequencies above fs/2 may appear at low frequency."],
[1,"Discrete sinusoid sampling","Input frequency / sample rate",0.05,0.95,0.05,0.9,0,20,-1,1,(n,a)=>Math.cos(2*Math.PI*a*n),"Sample index n","Sample amplitude","Synthetic cosine samples. At ratios .1 and .9 the integer samples are identical. Compare bars at integer indices; no physical frequency is inferred uniquely.","signed-bars"],
[1,"Timing jitter sensitivity bound","Timing deviation (μs)",0.5,5,0.5,1,0,1000,0,0.07,(f,a)=>2*Math.PI*f*2*a*1e-6,"Sinusoid frequency (Hz)","Peak first-order error bound (V)","Amplitude 2 V, small bounded timing perturbation. Error grows with frequency and timing deviation."],
[2,"Ideal code staircase","Bit depth",2,8,1,4,0,1,0,1,(x,n)=>Math.min(2**n-1,Math.floor(x*2**n))/2**n,"Normalized analog input","Lower-edge decoded code","More bits reduce bin width; lower-edge convention shown, top code clips. This is not the centered rounding-error model."],
[2,"Midpoint quantization error","Bit depth",2,6,1,3,0,1,-0.13,0.13,(x,n)=>(Math.min(2**n-1,Math.floor(x*2**n))+.5)/2**n-x,"Normalized analog input","Decoded minus actual","Ideal midpoint reconstruction. Sawtooth error magnitude ≤half bin; increase bits to shrink it. The uniform uncertainty model needs justification."],
[3,"Input-referred resolution","Conditioning gain",1,20,1,5,2,12,0,1,(n,a)=>4/(2**n*a),"Converter bit count N","Input-referred bin width (V)","Conceptual 4 V span and nonzero gain. Resolution improves with gain/bits, but range and saturation must be checked separately."]],
[
  "Distinguish continuous signal, sampling, quantization and decoded engineering quantity.",
  "Per-channel rate, Nyquist band and analog anti-alias filtering determine recoverable content.",
  "Use timing skew and jitter models when comparing dynamic channels.",
  "For uniform bins use span/2^N and explicitly state reconstruction convention.",
  "Distinguish ideal resolution from accuracy, saturation, reference drift and noise.",
  "Preserve raw codes, calibration, units, timestamps and flags; compute storage from stored bytes, not nominal bits."
]);
