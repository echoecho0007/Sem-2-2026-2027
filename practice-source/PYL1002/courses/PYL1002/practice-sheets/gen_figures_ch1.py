#!/usr/bin/env python3
"""Generate Chapter 1 figures for PYL1002 Practice Sheet."""
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
import matplotlib.gridspec as gridspec
from matplotlib.patches import FancyArrowPatch, Arc
import os

FIGDIR = os.path.join(os.path.dirname(__file__), 'figures')
os.makedirs(FIGDIR, exist_ok=True)

STYLE = {
    'font.family': 'serif',
    'font.size': 11,
    'axes.linewidth': 0.8,
    'axes.labelsize': 11,
    'xtick.labelsize': 10,
    'ytick.labelsize': 10,
    'lines.linewidth': 1.4,
    'figure.dpi': 150,
    'text.usetex': False,
}
plt.rcParams.update(STYLE)


def save(fig, name):
    path = os.path.join(FIGDIR, name)
    fig.savefig(path, dpi=150, bbox_inches='tight', facecolor='white')
    plt.close(fig)
    print(f"  Saved: {name}")


# ── Figure 1: Arbitrary potential well near minimum (Q1) ──────────────────────
def fig_potential_well():
    fig, ax = plt.subplots(figsize=(4.5, 3.5))
    x = np.linspace(-2.5, 2.5, 400)
    # Asymmetric anharmonic potential: V = x^2 + 0.3*x^3 + 0.05*x^4
    V = x**2 + 0.3*x**3 + 0.05*x**4
    # Find minimum
    x0 = x[np.argmin(V)]
    V0 = np.min(V)
    # Parabola approximation at minimum (k = V''(x0))
    # V''(x) = 2 + 1.8x + 0.6x^2; at x0
    k_eff = 2 + 1.8*x0 + 0.6*x0**2
    V_parab = V0 + 0.5*k_eff*(x - x0)**2

    ax.plot(x, V, 'k-', lw=1.6, label=r'$V(x)$')
    ax.plot(x, V_parab, 'k--', lw=1.2, label=r'Parabolic approx.')
    ax.axvline(x0, color='k', lw=0.7, ls=':')
    ax.set_xlabel(r'$x$')
    ax.set_ylabel(r'$V(x)$')
    ax.set_title('Arbitrary potential near a minimum', fontsize=10)
    ax.legend(fontsize=9, frameon=False)
    ax.set_ylim(-0.5, 6)
    ax.set_xlim(-2.5, 2.5)
    # Annotate x0
    ax.annotate(r'$x_0$', xy=(x0, -0.3), ha='center', fontsize=10)
    ax.text(1.4, 1.6, r'$V \approx \frac{1}{2}V^{\prime\prime}(x_0)(x-x_0)^2$',
            fontsize=8.5)
    ax.tick_params(which='both', direction='in')
    fig.tight_layout()
    save(fig, 'ch1_q1_potential_well.pdf')


# ── Figure 2: Spring-mass system + coordinate (Q2) ───────────────────────────
def fig_spring_mass():
    fig, ax = plt.subplots(figsize=(5, 2.8))
    ax.set_xlim(0, 10)
    ax.set_ylim(-1.2, 1.2)
    ax.set_aspect('equal')
    ax.axis('off')

    # Wall
    ax.fill_between([0, 0.2], [-1, 1], color='gray', alpha=0.5)
    ax.plot([0.2, 0.2], [-1, 1], 'k-', lw=1.5)

    # Spring (zigzag)
    xs = np.linspace(0.2, 5.5, 60)
    ys = 0.3*np.sin(np.linspace(0, 10*np.pi, 60))
    ax.plot(xs, ys, 'k-', lw=1.2)

    # Mass block
    rect = plt.Rectangle((5.5, -0.45), 1.0, 0.9, fc='lightgray', ec='k', lw=1.2)
    ax.add_patch(rect)
    ax.text(6.0, 0, r'$m$', ha='center', va='center', fontsize=12)

    # Arrow for x
    ax.annotate('', xy=(7.8, 0), xytext=(6.5, 0),
                arrowprops=dict(arrowstyle='->', color='k', lw=1.2))
    ax.text(7.9, 0, r'$x$', va='center', fontsize=11)

    # Equilibrium label
    ax.axvline(6.0, color='k', lw=0.7, ls='--', ymin=0.05, ymax=0.45)
    ax.text(6.0, -0.75, r'equil.', ha='center', fontsize=8.5)

    # Spring constant label
    ax.text(2.85, 0.6, r'$k$', ha='center', fontsize=11)

    ax.set_title('Mass–spring system', fontsize=10, pad=4)
    fig.tight_layout()
    save(fig, 'ch1_q2_spring_mass.pdf')


# ── Figure 3: Phase-space trajectory (ellipse) for SHM (Q3) ──────────────────
def fig_phase_space():
    fig, ax = plt.subplots(figsize=(4.0, 3.5))
    phi = np.linspace(0, 2*np.pi, 400)
    A = 1.0
    omega = 1.5
    x = A * np.cos(phi)
    v = -A * omega * np.sin(phi)
    ax.plot(x, v, 'k-', lw=1.5)
    # Arrow showing direction
    idx = 60
    ax.annotate('', xy=(x[idx+5], v[idx+5]), xytext=(x[idx], v[idx]),
                arrowprops=dict(arrowstyle='->', color='k', lw=1.1))
    ax.axhline(0, color='k', lw=0.5)
    ax.axvline(0, color='k', lw=0.5)
    ax.set_xlabel(r'$x$  (m)', fontsize=11)
    ax.set_ylabel(r'$\dot{x}$  (m/s)', fontsize=11)
    ax.set_title('Phase-space trajectory (SHM)', fontsize=10)
    ax.annotate(r'$A$', xy=(A, 0.05), fontsize=10)
    ax.annotate(r'$-A$', xy=(-A-0.18, 0.05), fontsize=10)
    ax.annotate(r'$A\omega_0$', xy=(0.05, A*omega+0.05), fontsize=10)
    ax.set_xlim(-1.4, 1.4)
    ax.set_ylim(-2.2, 2.2)
    ax.tick_params(which='both', direction='in')
    fig.tight_layout()
    save(fig, 'ch1_q3_phase_space.pdf')


# ── Figure 4: Damped oscillation envelopes (Q4) ──────────────────────────────
def fig_damped_envelopes():
    fig, axes = plt.subplots(1, 3, figsize=(9, 3.0), sharey=False)
    t = np.linspace(0, 8, 1000)

    # Underdamped
    gamma, omega0 = 0.5, 2.0
    omega_u = np.sqrt(omega0**2 - (gamma/2)**2)
    x = np.exp(-gamma*t/2) * np.cos(omega_u*t)
    env = np.exp(-gamma*t/2)
    axes[0].plot(t, x, 'k-', lw=1.3)
    axes[0].plot(t, env, 'k--', lw=0.8, label='envelope')
    axes[0].plot(t, -env, 'k--', lw=0.8)
    axes[0].set_title(r'Underdamped ($\gamma < 2\omega_0$)', fontsize=9)
    axes[0].set_xlabel(r'$t$', fontsize=10)
    axes[0].set_ylabel(r'$x(t)$', fontsize=10)
    axes[0].axhline(0, color='k', lw=0.5)

    # Critically damped
    omega0 = 1.0
    gamma = 2*omega0
    # x = (C1 + C2 t) exp(-omega0 t), with x(0)=1, v(0)=0 => C1=1, C2=omega0
    x = (1 + omega0*t) * np.exp(-omega0*t)
    axes[1].plot(t, x, 'k-', lw=1.3)
    axes[1].set_title(r'Critically damped ($\gamma = 2\omega_0$)', fontsize=9)
    axes[1].set_xlabel(r'$t$', fontsize=10)
    axes[1].axhline(0, color='k', lw=0.5)

    # Overdamped
    omega0 = 1.0
    gamma = 4.0
    mu1 = gamma/2 + np.sqrt((gamma/2)**2 - omega0**2)
    mu2 = gamma/2 - np.sqrt((gamma/2)**2 - omega0**2)
    # x(0)=1, v(0)=0 => C1 + C2 = 1; -mu1 C1 - mu2 C2 = 0
    C1 = mu2/(mu2 - mu1)
    C2 = 1 - C1
    x = C1*np.exp(-mu1*t) + C2*np.exp(-mu2*t)
    axes[2].plot(t, x, 'k-', lw=1.3)
    axes[2].set_title(r'Overdamped ($\gamma > 2\omega_0$)', fontsize=9)
    axes[2].set_xlabel(r'$t$', fontsize=10)
    axes[2].axhline(0, color='k', lw=0.5)

    for ax in axes:
        ax.tick_params(which='both', direction='in')
    fig.suptitle('Damped oscillation regimes', fontsize=10, y=1.01)
    fig.tight_layout()
    save(fig, 'ch1_q4_damped_envelopes.pdf')


# ── Figure 5: Resonance amplitude vs frequency (Q5) ──────────────────────────
def fig_resonance_amplitude():
    fig, ax = plt.subplots(figsize=(5.5, 3.8))
    omega = np.linspace(0.01, 3.0, 2000)
    omega0 = 1.0
    F = 1.0
    for gamma, ls, lbl in [(0.1, '-', r'$Q=10$'), (0.3, '--', r'$Q=3.33$'),
                            (0.6, ':', r'$Q=1.67$'), (1.5, '-.', r'$Q=0.67$')]:
        A = F / np.sqrt((omega0**2 - omega**2)**2 + gamma**2 * omega**2)
        ax.plot(omega/omega0, A, 'k'+ls, lw=1.3, label=lbl)
    ax.set_xlabel(r'$\omega/\omega_0$', fontsize=11)
    ax.set_ylabel(r'Amplitude $A(\omega)$', fontsize=11)
    ax.set_title('Resonance amplitude response', fontsize=10)
    ax.legend(fontsize=9, frameon=False, loc='upper right')
    ax.axvline(1.0, color='k', lw=0.5, ls=':')
    ax.set_xlim(0, 3.0)
    ax.set_ylim(0, 7)
    ax.tick_params(which='both', direction='in')
    fig.tight_layout()
    save(fig, 'ch1_q5_resonance_amplitude.pdf')


# ── Figure 6: Physical pendulum diagram (Q6) ─────────────────────────────────
def fig_physical_pendulum():
    fig, ax = plt.subplots(figsize=(3.5, 4.5))
    ax.set_xlim(-2, 2)
    ax.set_ylim(-4.5, 1)
    ax.axis('off')

    # Pivot
    ax.plot(0, 0, 'ko', ms=5)
    ax.plot([-0.5, 0.5], [0.1, 0.1], 'k-', lw=2)

    # Rigid rod at angle theta
    theta = np.radians(20)
    L = 3.0
    xc = L*np.sin(theta)
    yc = -L*np.cos(theta)

    # Rod
    ax.plot([0, xc], [0, yc], 'k-', lw=2)

    # Irregular body (ellipse)
    from matplotlib.patches import Ellipse
    el = Ellipse((xc, yc), 0.8, 1.4, angle=np.degrees(theta),
                 fc='lightgray', ec='k', lw=1.2)
    ax.add_patch(el)
    ax.text(xc+0.5, yc, r'$M$', fontsize=11)

    # CM dot
    ax.plot(xc, yc, 'k+', ms=8, mew=1.5)
    ax.text(xc+0.1, yc+0.3, 'CM', fontsize=9)

    # Dashed vertical
    ax.plot([0, 0], [0, -4.0], 'k--', lw=0.7)

    # Angle arc
    arc_t = np.linspace(-np.pi/2, -np.pi/2 + theta, 60)
    r_arc = 1.0
    ax.plot(r_arc*np.cos(arc_t), r_arc*np.sin(arc_t), 'k-', lw=0.9)
    ax.text(0.35, -0.85, r'$\theta$', fontsize=11)

    # Distance d label
    mid_x = xc/2
    mid_y = yc/2
    ax.annotate('', xy=(xc, yc), xytext=(0, 0),
                arrowprops=dict(arrowstyle='<->', color='k', lw=0.8))
    ax.text(mid_x - 0.5, mid_y + 0.1, r'$d$', fontsize=11)

    # Gravity arrow
    ax.annotate('', xy=(xc, yc - 0.9), xytext=(xc, yc + 0.1),
                arrowprops=dict(arrowstyle='->', color='k', lw=1.1))
    ax.text(xc + 0.15, yc - 0.5, r'$Mg$', fontsize=10)

    ax.set_title('Physical pendulum', fontsize=10)
    fig.tight_layout()
    save(fig, 'ch1_q6_physical_pendulum.pdf')


# ── Figure 7: RLC circuit (Q7) ────────────────────────────────────────────────
def fig_rlc_circuit():
    fig, ax = plt.subplots(figsize=(5.5, 3.5))
    ax.set_xlim(0, 10)
    ax.set_ylim(-1, 4)
    ax.axis('off')

    # Draw simple series RLC loop
    # Bottom wire
    ax.plot([1, 9], [0.5, 0.5], 'k-', lw=1.5)
    # Top wire
    ax.plot([1, 9], [3, 3], 'k-', lw=1.5)
    # Left wire (source)
    ax.plot([1, 1], [0.5, 3], 'k-', lw=1.5)
    # Right wire
    ax.plot([9, 9], [0.5, 3], 'k-', lw=1.5)

    # EMF source (left side) - circle with + and -
    ax.add_patch(plt.Circle((1, 1.75), 0.4, fc='white', ec='k', lw=1.2))
    ax.text(1, 1.75, r'$\mathcal{E}$', ha='center', va='center', fontsize=11)

    # R (top left segment)
    rx = np.linspace(2.0, 4.0, 60)
    ry = 3 + 0.25*np.sin(np.linspace(0, 8*np.pi, 60))
    ax.plot(rx, ry, 'k-', lw=1.3)
    ax.text(3.0, 3.6, r'$R$', ha='center', fontsize=11)

    # L (top middle segment) - coil
    for i in range(5):
        cx = 4.8 + i*0.5
        circ = plt.Circle((cx, 3.12), 0.18, fc='white', ec='k', lw=1.2)
        ax.add_patch(circ)
    ax.plot([4.6, 4.6], [3, 3.12], 'k-', lw=1.2)
    ax.plot([7.1, 7.1], [3, 3.12], 'k-', lw=1.2)
    ax.text(5.85, 3.6, r'$L$', ha='center', fontsize=11)

    # C (right side) - capacitor plates
    ax.plot([9, 9], [2.1, 2.5], 'k-', lw=1.5)   # plate top
    ax.plot([8.6, 9.4], [2.5, 2.5], 'k-', lw=2.5)
    ax.plot([8.6, 9.4], [2.1, 2.1], 'k-', lw=2.5)
    ax.plot([9, 9], [0.5, 2.1], 'k-', lw=1.5)
    ax.text(9.6, 2.3, r'$C$', ha='center', fontsize=11)

    # Charge label
    ax.annotate('', xy=(5, 1.0), xytext=(3.5, 1.0),
                arrowprops=dict(arrowstyle='->', color='k', lw=1.1))
    ax.text(4.2, 0.6, r'$q(t)$', fontsize=10)

    ax.set_title('Series RLC circuit', fontsize=10)
    fig.tight_layout()
    save(fig, 'ch1_q7_rlc_circuit.pdf')


# ── Figure 8: Coupled spring-mass (two masses, Q8) ───────────────────────────
# This is for coupled oscillators preview; still fits Ch1 in terms of
# the multi-spring mass problem involving equilibrium and SHM.
def fig_two_mass_spring():
    fig, ax = plt.subplots(figsize=(7, 2.5))
    ax.set_xlim(0, 14)
    ax.set_ylim(-1.2, 1.2)
    ax.axis('off')
    ax.set_aspect('equal')

    # Wall left
    ax.fill_between([0, 0.2], [-1, 1], color='gray', alpha=0.5)
    ax.plot([0.2, 0.2], [-1, 1], 'k-', lw=1.5)

    # Spring k1
    xs = np.linspace(0.2, 3.5, 60)
    ys = 0.25*np.sin(np.linspace(0, 10*np.pi, 60))
    ax.plot(xs, ys, 'k-', lw=1.2)
    ax.text(1.85, 0.55, r'$k$', ha='center', fontsize=11)

    # Mass m1
    rect1 = plt.Rectangle((3.5, -0.4), 0.9, 0.8, fc='lightgray', ec='k', lw=1.2)
    ax.add_patch(rect1)
    ax.text(3.95, 0, r'$m$', ha='center', va='center', fontsize=11)

    # Spring k2 (between masses)
    xs2 = np.linspace(4.4, 7.5, 60)
    ys2 = 0.25*np.sin(np.linspace(0, 10*np.pi, 60))
    ax.plot(xs2, ys2, 'k-', lw=1.2)
    ax.text(5.95, 0.55, r'$k$', ha='center', fontsize=11)

    # Mass m2
    rect2 = plt.Rectangle((7.5, -0.4), 0.9, 0.8, fc='lightgray', ec='k', lw=1.2)
    ax.add_patch(rect2)
    ax.text(7.95, 0, r'$m$', ha='center', va='center', fontsize=11)

    # Spring k3 (to wall)
    xs3 = np.linspace(8.4, 11.6, 60)
    ys3 = 0.25*np.sin(np.linspace(0, 10*np.pi, 60))
    ax.plot(xs3, ys3, 'k-', lw=1.2)
    ax.text(10.0, 0.55, r'$k$', ha='center', fontsize=11)

    # Wall right
    ax.fill_between([11.6, 11.8], [-1, 1], color='gray', alpha=0.5)
    ax.plot([11.6, 11.6], [-1, 1], 'k-', lw=1.5)

    # Displacement arrows
    ax.annotate('', xy=(5.1, -0.7), xytext=(3.95, -0.7),
                arrowprops=dict(arrowstyle='->', color='k', lw=1.0))
    ax.text(4.5, -1.0, r'$x_1$', ha='center', fontsize=10)

    ax.annotate('', xy=(9.1, -0.7), xytext=(7.95, -0.7),
                arrowprops=dict(arrowstyle='->', color='k', lw=1.0))
    ax.text(8.5, -1.0, r'$x_2$', ha='center', fontsize=10)

    ax.set_title('Two equal masses on three equal springs', fontsize=10)
    fig.tight_layout()
    save(fig, 'ch1_q8_two_mass_spring.pdf')


# ── Figure 9: Power vs frequency (Lorentzian) (Q9) ───────────────────────────
def fig_power_lorentzian():
    fig, ax = plt.subplots(figsize=(5.5, 3.8))
    omega = np.linspace(0.01, 3.0, 2000)
    omega0 = 1.0
    for gamma, ls, lbl in [(0.15, '-', r'$Q=6.67$'), (0.4, '--', r'$Q=2.5$'),
                            (1.0, ':', r'$Q=1$')]:
        f = (gamma**2 * omega**2) / ((omega0**2 - omega**2)**2 + gamma**2 * omega**2)
        ax.plot(omega/omega0, f, 'k'+ls, lw=1.3, label=lbl)
    ax.set_xlabel(r'$\omega/\omega_0$', fontsize=11)
    ax.set_ylabel(r'$\langle P \rangle$ (normalized)', fontsize=11)
    ax.set_title('Average power absorbed vs driving frequency', fontsize=10)
    ax.legend(fontsize=9, frameon=False)
    ax.axvline(1.0, color='k', lw=0.5, ls=':')
    # Mark FWHM for first curve
    gamma_ref = 0.15
    f_ref = (gamma_ref**2 * omega**2) / ((omega0**2 - omega**2)**2 + gamma_ref**2 * omega**2)
    ax.axhline(0.5, color='k', lw=0.5, ls='--')
    ax.text(0.05, 0.52, r'$\frac{1}{2}P_{\max}$', fontsize=9)
    ax.set_xlim(0, 3.0)
    ax.set_ylim(0, 1.15)
    ax.tick_params(which='both', direction='in')
    fig.tight_layout()
    save(fig, 'ch1_q9_power_lorentzian.pdf')


# ── Figure 10: Torsion oscillator (Q10) ──────────────────────────────────────
def fig_torsion_oscillator():
    fig, ax = plt.subplots(figsize=(4.0, 4.5))
    ax.set_xlim(-3, 3)
    ax.set_ylim(-0.5, 5.5)
    ax.axis('off')

    # Ceiling support
    ax.fill_between([-1.5, 1.5], [4.8, 4.8], [5.2, 5.2], color='gray', alpha=0.6)
    ax.plot([-1.5, 1.5], [4.8, 4.8], 'k-', lw=1.5)

    # Wire (vertical cylinder)
    ax.plot([0, 0], [2.5, 4.8], 'k-', lw=2.0)
    ax.text(0.15, 3.65, r'wire ($\kappa$)', fontsize=9)

    # Disk (at angle theta)
    theta = np.radians(25)
    # Ellipse representing disk
    from matplotlib.patches import Ellipse
    disk = Ellipse((0, 1.5), 2.5*np.cos(theta)*2, 0.5, angle=0,
                   fc='lightgray', ec='k', lw=1.3)
    # Simpler: draw rectangle rotated
    corners = np.array([[-1.2, -0.2], [1.2, -0.2], [1.2, 0.2], [-1.2, 0.2], [-1.2, -0.2]])
    rot = np.array([[np.cos(theta), -np.sin(theta)],
                    [np.sin(theta),  np.cos(theta)]])
    corners_r = corners @ rot.T
    corners_r[:, 1] += 1.5
    ax.fill(corners_r[:, 0], corners_r[:, 1], fc='lightgray', ec='k', lw=1.3)
    ax.text(1.5, 1.5, r'$I$', fontsize=11)

    # Angle arc
    arc_angles = np.linspace(0, theta, 40)
    r = 0.9
    ax.plot(r*np.cos(arc_angles), 1.5 + r*np.sin(arc_angles), 'k-', lw=0.9)
    ax.text(0.55, 1.95, r'$\theta$', fontsize=11)

    # Dashed equilibrium line
    ax.plot([-1.3, 1.3], [1.5, 1.5], 'k--', lw=0.7)

    # Wire attachment at top of disk
    ax.plot([0, 0], [1.7, 2.5], 'k-', lw=2.0)

    ax.set_title('Torsion oscillator', fontsize=10)
    fig.tight_layout()
    save(fig, 'ch1_q10_torsion.pdf')


# ── Figure 11: LC circuit with oscillating charge (Q11) ──────────────────────
def fig_lc_circuit_osc():
    fig, axes = plt.subplots(1, 2, figsize=(7.5, 3.0))

    # Left: circuit diagram
    ax = axes[0]
    ax.set_xlim(0, 6)
    ax.set_ylim(0, 5)
    ax.axis('off')
    # Simple LC loop
    ax.plot([0.5, 5.5], [0.5, 0.5], 'k-', lw=1.5)   # bottom
    ax.plot([0.5, 5.5], [4, 4], 'k-', lw=1.5)         # top
    ax.plot([0.5, 0.5], [0.5, 4], 'k-', lw=1.5)       # left
    ax.plot([5.5, 5.5], [0.5, 4], 'k-', lw=1.5)       # right

    # Capacitor on left side
    ax.plot([0.1, 0.9], [2.0, 2.0], 'k-', lw=2.5)
    ax.plot([0.1, 0.9], [2.5, 2.5], 'k-', lw=2.5)
    ax.text(1.1, 2.25, r'$C$', fontsize=11)

    # Inductor on top (coils)
    for i in range(4):
        cx = 2.0 + i*0.8
        circ = plt.Circle((cx, 4.12), 0.3, fc='white', ec='k', lw=1.2)
        ax.add_patch(circ)
    ax.plot([1.7, 1.7], [4, 4.12], 'k-', lw=1.2)
    ax.plot([5.3, 5.3], [4, 4.12], 'k-', lw=1.2)
    ax.text(3.5, 4.75, r'$L$', ha='center', fontsize=11)

    ax.set_title('LC circuit', fontsize=10)

    # Right: q(t) oscillation
    ax2 = axes[1]
    t = np.linspace(0, 4*np.pi, 500)
    q = np.cos(t)
    ax2.plot(t, q, 'k-', lw=1.4)
    ax2.axhline(0, color='k', lw=0.5)
    ax2.set_xlabel(r'$t$', fontsize=11)
    ax2.set_ylabel(r'$q(t)$', fontsize=11)
    ax2.set_title(r'Charge oscillation $q(t) = Q_0 \cos(\omega_0 t)$', fontsize=9)
    ax2.set_xticks([0, np.pi, 2*np.pi, 3*np.pi, 4*np.pi])
    ax2.set_xticklabels(['0', r'$\pi/\omega_0$', r'$2\pi/\omega_0$',
                          r'$3\pi/\omega_0$', r'$4\pi/\omega_0$'], fontsize=8)
    ax2.tick_params(which='both', direction='in')
    ax2.annotate(r'$Q_0$', xy=(0.1, 0.95), fontsize=10)

    fig.tight_layout()
    save(fig, 'ch1_q11_lc_oscillation.pdf')


# ── Figure 12: Underdamped decay showing Q (Q12) ─────────────────────────────
def fig_q_decay():
    fig, ax = plt.subplots(figsize=(6.0, 3.5))
    omega0 = 2.0*np.pi   # 1 Hz natural frequency
    Q = 8
    gamma = omega0 / Q
    omega_u = np.sqrt(omega0**2 - (gamma/2)**2)
    t = np.linspace(0, Q*2*np.pi/omega0 * 1.1, 2000)
    x = np.exp(-gamma*t/2) * np.cos(omega_u*t)
    env = np.exp(-gamma*t/2)

    ax.plot(t, x, 'k-', lw=1.3, label=r'$x(t)$')
    ax.plot(t, env, 'k--', lw=1.0, label=r'envelope $e^{-\gamma t/2}$')
    ax.plot(t, -env, 'k--', lw=1.0)
    ax.axhline(0, color='k', lw=0.5)

    # Mark period
    T_osc = 2*np.pi/omega_u
    ax.axvline(T_osc, color='k', lw=0.5, ls=':')
    ax.text(T_osc+0.02, 0.6, r'$T_d$', fontsize=9)

    # Mark e^{-pi/Q} drop
    ax.annotate(r'$e^{-\pi/Q}$ per cycle', xy=(T_osc, np.exp(-gamma*T_osc/2)),
                xytext=(T_osc+0.3, 0.8),
                arrowprops=dict(arrowstyle='->', lw=0.8), fontsize=9)

    ax.set_xlabel(r'$t$ (s)', fontsize=11)
    ax.set_ylabel(r'$x(t)$', fontsize=11)
    ax.set_title(r'Underdamped oscillation (Q = 8)', fontsize=10)
    ax.legend(fontsize=9, frameon=False, loc='upper right')
    ax.tick_params(which='both', direction='in')
    fig.tight_layout()
    save(fig, 'ch1_q12_q_factor_decay.pdf')


if __name__ == '__main__':
    print("Generating Chapter 1 figures...")
    fig_potential_well()
    fig_spring_mass()
    fig_phase_space()
    fig_damped_envelopes()
    fig_resonance_amplitude()
    fig_physical_pendulum()
    fig_rlc_circuit()
    fig_two_mass_spring()
    fig_power_lorentzian()
    fig_torsion_oscillator()
    fig_lc_circuit_osc()
    fig_q_decay()
    print("All Chapter 1 figures generated.")
