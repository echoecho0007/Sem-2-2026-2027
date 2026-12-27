#!/usr/bin/env python3
"""Generate figures for Chapters 6–10 of PYL1002."""
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyArrowPatch, Arc, Circle, Rectangle
import os

FIGDIR = os.path.join(os.path.dirname(__file__), 'figures')
os.makedirs(FIGDIR, exist_ok=True)

STYLE = {'font.family':'serif','font.size':10,'axes.linewidth':0.8,
         'axes.labelsize':10,'xtick.labelsize':9,'ytick.labelsize':9,
         'lines.linewidth':1.3,'figure.dpi':150,'text.usetex':False}
plt.rcParams.update(STYLE)

def save(fig, name):
    fig.savefig(os.path.join(FIGDIR, name), dpi=150, bbox_inches='tight', facecolor='white')
    plt.close(fig)
    print(f"  {name}")

# ═══════════════════════════════════════════════════════════════════════════════
# CHAPTER 6 — Boundaries and Doppler
# ═══════════════════════════════════════════════════════════════════════════════

def ch6_refl_trans_coeffs():
    """Reflection and transmission coefficients vs impedance ratio."""
    fig, axes = plt.subplots(1,2,figsize=(9,3.5))
    r = np.linspace(0.01, 10, 400)
    R = (1-r)/(1+r)
    T = 2/(1+r)
    R_power = R**2
    T_power = r*T**2  # (Z2/Z1)*T^2 for energy conservation
    axes[0].plot(r, R, 'k-', lw=1.3, label=r'$R=\frac{1-\alpha}{1+\alpha}$')
    axes[0].plot(r, T, 'k--', lw=1.3, label=r'$T=\frac{2}{1+\alpha}$')
    axes[0].axhline(0,color='k',lw=0.4); axes[0].axvline(1,color='k',lw=0.4,ls=':')
    axes[0].set_xlabel(r'$\alpha=Z_2/Z_1$',fontsize=10); axes[0].set_ylabel('Coefficient',fontsize=10)
    axes[0].set_title('Displacement R and T vs $Z_2/Z_1$',fontsize=10)
    axes[0].legend(fontsize=9,frameon=False); axes[0].tick_params(which='both',direction='in')
    axes[1].plot(r, R_power, 'k-', lw=1.3, label=r'$\mathcal{R}=R^2$ (reflected power)')
    axes[1].plot(r, T_power, 'k--', lw=1.3, label=r'$\mathcal{T}=\alpha T^2$ (transmitted power)')
    axes[1].plot(r, R_power+T_power, 'k:', lw=1.0, label=r'$\mathcal{R}+\mathcal{T}=1$')
    axes[1].set_xlabel(r'$\alpha=Z_2/Z_1$',fontsize=10); axes[1].set_ylabel('Power fraction',fontsize=10)
    axes[1].set_title('Energy reflection and transmission',fontsize=10)
    axes[1].legend(fontsize=8,frameon=False); axes[1].tick_params(which='both',direction='in')
    axes[1].set_ylim(0,1.2)
    fig.tight_layout()
    save(fig,'ch6_q1_rt_coefficients.pdf')

def ch6_doppler_cases():
    """Doppler effect: moving source and moving observer."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
    # Moving source: compressed/expanded wavefronts
    for ax, v_s, v_obs, title in [
        (axes[0], 0.6, 0, 'Moving source ($v_s = 0.6v$)'),
        (axes[1], 0, 0.4, 'Moving observer ($v_{obs} = 0.4v$)')]:
        ax.set_xlim(-6, 6); ax.set_ylim(-6, 6); ax.set_aspect('equal'); ax.axis('off')
        # Source position history and wavefronts
        v_wave = 1.0; T = 1.0
        n_circles = 5
        for i in range(n_circles):
            t_emit = (n_circles - 1 - i) * T
            t_now = (n_circles-1)*T
            x_emit = -v_s * t_emit  # source moved to left
            r = v_wave*(t_now - t_emit)
            circle = plt.Circle((x_emit, 0), r, fill=False, ec='k',
                                 lw=0.8 + 0.2*(n_circles-i))
            ax.add_patch(circle)
        # Current source position
        ax.plot(-v_s*(n_circles-1)*T, 0, 'ko', ms=8)
        ax.text(-v_s*(n_circles-1)*T, 0.4, 'source', ha='center', fontsize=8)
        if v_obs > 0:
            ax.annotate('', xy=(3+0.6,0), xytext=(3,0),
                        arrowprops=dict(arrowstyle='->', color='k', lw=1.2))
            ax.text(3.3, 0.5, 'observer', fontsize=8)
        ax.set_title(title, fontsize=10)
    fig.tight_layout()
    save(fig,'ch6_q3_doppler.pdf')

def ch6_mach_cone():
    """Mach cone for supersonic source."""
    fig, ax = plt.subplots(figsize=(6, 4))
    ax.set_xlim(-2, 7); ax.set_ylim(-4, 4); ax.set_aspect('equal'); ax.axis('off')
    v_s = 2.0; v_w = 1.0  # Mach 2
    t_now = 3.0
    n = 7
    for i in range(n):
        t_emit = i * t_now/(n-1)
        x_emit = v_s * t_emit
        r = v_w * (t_now - t_emit)
        if r > 0:
            circle = plt.Circle((x_emit, 0), r, fill=False, ec='gray',
                                 lw=0.7, alpha=0.8)
            ax.add_patch(circle)
    # Current source
    x_now = v_s*t_now
    ax.plot(x_now, 0, 'ko', ms=8)
    ax.text(x_now, 0.3, 'source', ha='center', fontsize=9)
    # Mach cone angle
    alpha = np.arcsin(v_w/v_s)
    L = 4.0
    ax.plot([x_now, x_now - L*np.cos(alpha)], [0, L*np.sin(alpha)], 'k-', lw=1.5)
    ax.plot([x_now, x_now - L*np.cos(alpha)], [0, -L*np.sin(alpha)], 'k-', lw=1.5)
    ax.text(x_now - 2.5, 1.5, r'$\sin\alpha = v/v_s$', fontsize=10)
    ax.text(x_now - 1.8, 2.3, r'$M = v_s/v$', fontsize=10)
    arc = Arc((x_now,0), 1.8, 1.8, angle=0,
              theta1=180-np.degrees(alpha), theta2=180,
              color='k', lw=0.9)
    ax.add_patch(arc)
    ax.text(x_now-1.1, 0.4, r'$\alpha$', fontsize=10)
    ax.set_title(f'Mach cone: $M = v_s/v = 2$ (Mach 2)', fontsize=10)
    fig.tight_layout()
    save(fig,'ch6_q5_mach_cone.pdf')

def ch6_standing_wave_string():
    """Standing waves from fixed-fixed BC with mode diagram."""
    fig, ax = plt.subplots(figsize=(7, 4))
    x = np.linspace(0, 1, 500)
    offsets = [0, 2, 4, 6]
    for n, offset in zip([1,2,3,4], offsets):
        y = np.sin(n*np.pi*x) + offset
        ax.plot(x, y, 'k-', lw=1.3)
        ax.axhline(offset, color='k', lw=0.3, ls=':', xmin=0, xmax=1)
        ax.text(1.02, offset, f'$n={n}$\n$f_{n}={n}f_1$', fontsize=9, va='center')
        ax.text(-0.05, offset, f'$\\lambda_{n}=2L/{n}$', fontsize=8.5, va='center', ha='right')
    ax.set_xlim(-0.3, 1.5)
    ax.set_xlabel(r'$x/L$', fontsize=10)
    ax.set_title('Harmonic series: fixed–fixed string', fontsize=10)
    ax.plot([0,0],[-0.5,6.7],'k-',lw=2); ax.plot([1,1],[-0.5,6.7],'k-',lw=2)
    ax.set_yticks([]); ax.tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch6_q2_standing_harmonics.pdf')

def ch6_phase_velocity_group():
    """Phase and group velocity in dispersive medium."""
    fig, axes = plt.subplots(1,2,figsize=(9,3.5))
    # Left: dispersion curve with tangent and secant
    k = np.linspace(0.1, 3.0, 300)
    # Klein-Gordon: omega^2 = omega_s^2 + c^2 k^2
    omega_s, c = 1.0, 1.0
    omega = np.sqrt(omega_s**2 + c**2*k**2)
    ax = axes[0]
    ax.plot(k, omega, 'k-', lw=1.5, label=r'$\omega(k)$')
    # At k0=1.5
    k0 = 1.5
    o0 = np.sqrt(omega_s**2 + c**2*k0**2)
    vp = o0/k0
    vg = c**2*k0/o0
    ax.plot([0, k0], [0, vp*k0], 'k--', lw=0.9, label=fr'$v_p=\omega/k={vp:.2f}$')
    dk = 1.0
    ax.plot([k0-dk, k0+dk], [o0-vg*dk, o0+vg*dk], 'k:', lw=1.1,
            label=fr'$v_g=d\omega/dk={vg:.2f}$')
    ax.scatter([k0],[o0],c='k',s=40,zorder=5)
    ax.set_xlabel(r'$k$',fontsize=10); ax.set_ylabel(r'$\omega$',fontsize=10)
    ax.set_title(r'Klein–Gordon: $\omega^2=\omega_s^2+c^2k^2$',fontsize=10)
    ax.legend(fontsize=8,frameon=False); ax.tick_params(which='both',direction='in')
    # Right: wave packet moving at vg
    ax2 = axes[1]
    x = np.linspace(-15, 15, 2000)
    sigma = 3.0
    for t, ls, lss in [(0,'k-','-'),(3,'k--','--')]:
        carrier = np.cos(k0*x - o0*t)
        envelope = np.exp(-(x - vg*t)**2/(2*sigma**2))
        ax2.plot(x, envelope*carrier, ls, lw=1.0, alpha=0.9, label=f't={t}')
        ax2.plot(x, envelope, color='gray', lw=0.6, alpha=0.5, ls=lss)
        ax2.plot(x, -envelope, color='gray', lw=0.6, alpha=0.5, ls=lss)
    ax2.set_xlabel(r'$x$',fontsize=10); ax2.set_ylabel(r'$\psi(x,t)$',fontsize=10)
    ax2.set_title(r'Wave packet moving at $v_g$',fontsize=10)
    ax2.legend(fontsize=9,frameon=False); ax2.tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch6_q9_phase_group.pdf')

# ═══════════════════════════════════════════════════════════════════════════════
# CHAPTER 7 — Electromagnetic Waves & Polarization
# ═══════════════════════════════════════════════════════════════════════════════

def ch7_em_field_geometry():
    """E, B, k geometry for a plane EM wave."""
    from mpl_toolkits.mplot3d import Axes3D
    fig = plt.figure(figsize=(5.5, 4.5))
    ax = fig.add_subplot(111, projection='3d')
    z = np.linspace(0, 2*np.pi, 100)
    E = np.sin(z)
    B = np.sin(z)
    # E along x, B along y, k along z
    ax.plot(np.zeros_like(z), np.zeros_like(z), z, 'k-', lw=0.7, alpha=0.5)
    ax.plot(E, np.zeros_like(z), z, 'k-', lw=1.5, label=r'$\mathbf{E}$ (x-dir)')
    ax.plot(np.zeros_like(z), B, z, 'k--', lw=1.5, label=r'$\mathbf{B}$ (y-dir)')
    # Arrows
    ax.quiver(0,0,np.pi, 1,0,0, color='k', lw=1.5, arrow_length_ratio=0.3)
    ax.quiver(0,0,np.pi, 0,1,0, color='k', lw=1.5, arrow_length_ratio=0.3)
    ax.quiver(0,0,0, 0,0,1.5, color='k', lw=1.5, arrow_length_ratio=0.2)
    ax.text(1.2, 0, np.pi, r'$\mathbf{E}$', fontsize=11)
    ax.text(0, 1.2, np.pi, r'$\mathbf{B}$', fontsize=11)
    ax.text(0, 0, 1.6, r'$\hat{k}$', fontsize=11)
    ax.set_xlabel('x'); ax.set_ylabel('y'); ax.set_zlabel(r'$kz$')
    ax.set_title('Plane EM wave: E, B, k are mutually perpendicular', fontsize=9)
    ax.legend(fontsize=9, frameon=False)
    fig.tight_layout()
    save(fig,'ch7_q1_em_geometry.pdf')

def ch7_polarization_states():
    """Linear, circular and elliptical polarization."""
    fig, axes = plt.subplots(1, 3, figsize=(10, 3.5))
    phi = np.linspace(0, 2*np.pi, 300)
    titles = ['Linear\n$\\delta=0$', 'Circular\n$\\delta=\\pi/2$', 'Elliptical\n$\\delta=\\pi/4$']
    deltas = [0, np.pi/2, np.pi/4]
    for ax, title, delta in zip(axes, titles, deltas):
        Ex = np.cos(phi)
        Ey = np.cos(phi + delta)
        ax.plot(Ex, Ey, 'k-', lw=1.5)
        ax.set_xlim(-1.4, 1.4); ax.set_ylim(-1.4, 1.4)
        ax.set_aspect('equal')
        ax.axhline(0, color='k', lw=0.3); ax.axvline(0, color='k', lw=0.3)
        ax.set_xlabel(r'$E_x$', fontsize=10); ax.set_ylabel(r'$E_y$', fontsize=10)
        ax.set_title(title, fontsize=10)
        ax.tick_params(which='both', direction='in')
        # Arrow showing direction
        idx = 60
        ax.annotate('', xy=(Ex[idx+3],Ey[idx+3]), xytext=(Ex[idx],Ey[idx]),
                    arrowprops=dict(arrowstyle='->', color='k', lw=1.0))
    fig.suptitle('Polarization states in the ($E_x, E_y$) plane', fontsize=10, y=1.02)
    fig.tight_layout()
    save(fig,'ch7_q3_polarization.pdf')

def ch7_brewster_angle():
    """Fresnel coefficients and Brewster's angle."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
    theta_i = np.linspace(0, np.pi/2 - 0.01, 500)
    n1, n2 = 1.0, 1.5
    theta_t = np.arcsin(n1*np.sin(theta_i)/n2)
    # s and p reflection coefficients (Fresnel)
    rs = (n1*np.cos(theta_i) - n2*np.cos(theta_t)) / (n1*np.cos(theta_i) + n2*np.cos(theta_t))
    rp = (n2*np.cos(theta_i) - n1*np.cos(theta_t)) / (n2*np.cos(theta_i) + n1*np.cos(theta_t))
    Rs = rs**2; Rp = rp**2
    theta_B = np.degrees(np.arctan(n2/n1))
    axes[0].plot(np.degrees(theta_i), Rs, 'k-', lw=1.3, label=r'$R_s$ (TE)')
    axes[0].plot(np.degrees(theta_i), Rp, 'k--', lw=1.3, label=r'$R_p$ (TM)')
    axes[0].axvline(theta_B, color='k', lw=0.6, ls=':')
    axes[0].text(theta_B+0.5, 0.3, fr"$\theta_B={theta_B:.1f}°$", fontsize=9)
    axes[0].set_xlabel(r'Incidence angle $\theta_i$ (°)', fontsize=10)
    axes[0].set_ylabel('Reflectance', fontsize=10)
    axes[0].set_title(fr'Fresnel: $n_1=1.0$, $n_2=1.5$', fontsize=10)
    axes[0].legend(fontsize=9, frameon=False); axes[0].tick_params(which='both',direction='in')
    # Diagram of refraction geometry
    ax2 = axes[1]; ax2.set_xlim(-3,3); ax2.set_ylim(-3,3); ax2.axis('off')
    ax2.axhline(0, color='k', lw=1.0)
    ax2.fill_between([-3,3],[-3,0], color='lightgray', alpha=0.3)
    theta_i0, theta_t0 = np.radians(55), np.arcsin(n1*np.sin(np.radians(55))/n2)
    ax2.annotate('',xy=(-np.sin(theta_i0)*2, np.cos(theta_i0)*2),
                 xytext=(0,0), arrowprops=dict(arrowstyle='<-',color='k',lw=1.3))
    ax2.annotate('',xy=(np.sin(theta_t0)*2, -np.cos(theta_t0)*2),
                 xytext=(0,0), arrowprops=dict(arrowstyle='->',color='k',lw=1.3))
    ax2.plot([0,0],[0,2.5],'k--',lw=0.7)
    ax2.text(-0.5,1.5,r'$\theta_i$',fontsize=10)
    ax2.text(0.4,-1.2,r'$\theta_t$',fontsize=10)
    ax2.text(-2.5,0.3,r'$n_1$',fontsize=10); ax2.text(-2.5,-0.5,r'$n_2$',fontsize=10)
    ax2.text(0,2.8,r'$n_1\sin\theta_i=n_2\sin\theta_t$',ha='center',fontsize=9)
    ax2.set_title("Snell's law geometry",fontsize=10)
    fig.tight_layout()
    save(fig,'ch7_q5_brewster.pdf')

def ch7_poynting():
    """Poynting vector and radiation pressure."""
    fig, ax = plt.subplots(figsize=(5, 3.5))
    t = np.linspace(0, 4*np.pi, 500)
    E = np.cos(t)
    B = np.cos(t)
    S = E*B  # Poynting (proportional)
    ax.plot(t, E**2, 'k-', lw=1.3, label=r'$u_E = \epsilon_0 E^2/2$')
    ax.plot(t, B**2, 'k--', lw=1.3, label=r'$u_B = B^2/(2\mu_0)$')
    ax.plot(t, S, 'k:', lw=1.3, label=r'$S \propto E \times B$')
    ax.axhline(0.5, color='k', lw=0.5, ls='-.', alpha=0.6)
    ax.text(4.5, 0.55, r'$\langle S \rangle$', fontsize=9)
    ax.set_xlabel(r'$kz - \omega t$', fontsize=10)
    ax.set_ylabel('(normalized)', fontsize=10)
    ax.set_title('EM energy density and Poynting vector', fontsize=10)
    ax.legend(fontsize=9, frameon=False)
    ax.tick_params(which='both', direction='in')
    fig.tight_layout()
    save(fig,'ch7_q4_poynting.pdf')

# ═══════════════════════════════════════════════════════════════════════════════
# CHAPTER 8 — Interference and Diffraction
# ═══════════════════════════════════════════════════════════════════════════════

def ch8_double_slit():
    """Double-slit interference pattern."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
    theta = np.linspace(-np.pi/2, np.pi/2, 2000)
    # Intensity: I = I0 cos^2(delta/2) where delta = 2*pi*d*sin(theta)/lambda
    d_lam = 5.0  # d/lambda
    delta = 2*np.pi*d_lam*np.sin(theta)
    I = np.cos(delta/2)**2
    axes[0].plot(np.degrees(theta), I, 'k-', lw=1.3)
    axes[0].set_xlabel(r'$\theta$ (°)', fontsize=10)
    axes[0].set_ylabel(r'$I(\theta)/I_0$', fontsize=10)
    axes[0].set_title(r'Two-slit interference ($d/\lambda=5$)', fontsize=10)
    axes[0].set_xlim(-40, 40); axes[0].tick_params(which='both',direction='in')
    # Diagram showing path difference
    ax2 = axes[1]; ax2.set_xlim(-2,8); ax2.set_ylim(-3.5,3.5); ax2.axis('off')
    # Slits
    ax2.plot([-0.1,0.1],[1,1],'k-',lw=2); ax2.plot([-0.1,0.1],[-1,-1],'k-',lw=2)
    ax2.plot([0,0],[1.5,3],'k-',lw=1); ax2.plot([0,0],[-1.5,-3],'k-',lw=1)
    ax2.text(-0.5,0,r'$d$',ha='center',fontsize=10)
    # Rays to point P
    P = np.array([7, 2])
    for y_slit in [1, -1]:
        d_to_P = np.sqrt((P[0])**2 + (P[1]-y_slit)**2)
        ax2.annotate('',xy=P,xytext=(0,y_slit),
                     arrowprops=dict(arrowstyle='->', color='k', lw=1.0))
    ax2.text(P[0]+0.1, P[1], 'P', fontsize=10)
    ax2.text(3.5, 1.8, r'path diff $= d\sin\theta$', fontsize=9)
    ax2.text(3.5, -2.8, r'$\Delta = d\sin\theta$', fontsize=10)
    fig.tight_layout()
    save(fig,'ch8_q1_double_slit.pdf')

def ch8_n_slit():
    """N-slit interference for various N."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
    theta = np.linspace(-np.pi, np.pi, 5000)
    d_lam = 3.0
    delta = np.pi*d_lam*np.sin(theta)
    ax = axes[0]
    for N, ls in [(2,'k-'),(3,'k--'),(5,'k:'),(10,'k-.')]:
        # I = (sin(N*delta/2)/(N*sin(delta/2)))^2 normalized to 1
        with np.errstate(divide='ignore', invalid='ignore'):
            I = np.where(np.abs(np.sin(delta)) < 1e-9, 1.0,
                         (np.sin(N*delta)/(N*np.sin(delta)))**2)
        ax.plot(np.degrees(theta), I, ls, lw=1.1, label=f'N={N}')
    ax.set_xlabel(r'$\theta$ (°)',fontsize=10); ax.set_ylabel(r'$I/I_{\max}$',fontsize=10)
    ax.set_title(r'N-slit interference ($d/\lambda=3$)',fontsize=10)
    ax.set_xlim(-60,60); ax.legend(fontsize=8,frameon=False)
    ax.tick_params(which='both',direction='in')
    # Principal maxima positions
    ax2 = axes[1]
    N_vals = np.arange(2, 15)
    primary_width = 2/(N_vals)  # fractional half-width
    ax2.plot(N_vals, 1/N_vals, 'ko-', ms=5, lw=1.2, label='Peak width $\propto 1/N$')
    ax2.plot(N_vals, N_vals**2/N_vals[0]**2, 'k^--', ms=5, lw=1.2,
             label=r'Peak height $\propto N^2$')
    ax2.set_xlabel('N (number of slits)',fontsize=10); ax2.set_ylabel('Normalized',fontsize=10)
    ax2.set_title('Peak width and height vs N',fontsize=10)
    ax2.legend(fontsize=9,frameon=False); ax2.tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch8_q3_n_slit.pdf')

def ch8_single_slit():
    """Single-slit diffraction pattern."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
    theta = np.linspace(-3*np.pi, 3*np.pi, 5000)
    beta_half = theta  # beta/2 = pi*a*sin(theta)/lambda (normalized)
    with np.errstate(divide='ignore', invalid='ignore'):
        I = np.where(np.abs(beta_half) < 1e-9, 1.0, (np.sin(beta_half)/beta_half)**2)
    axes[0].plot(theta/np.pi, I, 'k-', lw=1.3)
    axes[0].set_xlabel(r'$\pi a \sin\theta / \lambda$', fontsize=10)
    axes[0].set_ylabel(r'$I(\theta)/I_0$', fontsize=10)
    axes[0].set_title('Single-slit diffraction', fontsize=10)
    axes[0].set_xlim(-3, 3)
    # Mark minima
    for m in [-3,-2,-1,1,2,3]:
        axes[0].axvline(m, color='k', lw=0.5, ls=':')
    axes[0].tick_params(which='both',direction='in')
    # Combined: single × double-slit
    ax2 = axes[1]
    a_lam = 0.5  # a/lambda (slit width)
    d_lam = 2.0  # d/lambda (slit separation)
    theta2 = np.linspace(-2*np.pi, 2*np.pi, 5000)
    beta2 = np.pi*a_lam*np.sin(theta2)
    delta2 = np.pi*d_lam*np.sin(theta2)
    with np.errstate(divide='ignore', invalid='ignore'):
        env = np.where(np.abs(beta2) < 1e-9, 1.0, (np.sin(beta2)/beta2)**2)
        I2 = env * np.cos(delta2)**2
    ax2.plot(theta2/np.pi, I2, 'k-', lw=1.3, label='Double-slit × envelope')
    ax2.plot(theta2/np.pi, env, 'k--', lw=1.0, label='Single-slit envelope')
    ax2.set_xlabel(r'$\theta$ (normalized)', fontsize=10)
    ax2.set_ylabel(r'$I(\theta)/I_0$', fontsize=10)
    ax2.set_title('Double-slit × single-slit envelope', fontsize=10)
    ax2.legend(fontsize=8, frameon=False); ax2.tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch8_q5_single_slit.pdf')

def ch8_huygens():
    """Huygens construction: wavefront diagram."""
    fig, ax = plt.subplots(figsize=(5.5, 4.5))
    ax.set_xlim(-1, 7); ax.set_ylim(-4, 4); ax.set_aspect('equal'); ax.axis('off')
    # Incoming plane wavefront
    for x in [0, -0.5, -1.0]:
        ax.plot([x, x], [-3.5, 3.5], 'k-', lw=0.7, alpha=0.5)
    ax.plot([0,0],[-3.5,3.5],'k-',lw=1.5)
    ax.text(-0.5, 3.8, 'Incoming wavefront', ha='center', fontsize=9)
    # Huygens secondary wavelets
    n_sources = 9
    y_sources = np.linspace(-3, 3, n_sources)
    r_wavelet = 2.0
    for ys in y_sources:
        circle = plt.Circle((0, ys), r_wavelet, fill=False, ec='k',
                             lw=0.5, alpha=0.7, ls='--')
        ax.add_patch(circle)
        ax.plot(0, ys, 'k.', ms=4)
    # New wavefront (envelope)
    ax.plot([r_wavelet]*100, np.linspace(-3,3,100), 'k-', lw=1.8)
    ax.text(r_wavelet+0.1, 3.5, 'New wavefront', ha='left', fontsize=9)
    ax.annotate('', xy=(r_wavelet+0.5, 0), xytext=(0.5, 0),
                arrowprops=dict(arrowstyle='->', color='k', lw=1.3))
    ax.text(r_wavelet+0.5, -0.4, r'$v$', fontsize=10)
    ax.set_title("Huygens' construction: plane wave", fontsize=10)
    fig.tight_layout()
    save(fig,'ch8_q2_huygens.pdf')

def ch8_thin_film():
    """Thin film interference diagram."""
    fig, ax = plt.subplots(figsize=(4.5, 4.0))
    ax.set_xlim(0, 6); ax.set_ylim(-1, 5); ax.axis('off')
    # Film
    ax.fill_between([0,6],[1,1],[3,3], color='lightgray', alpha=0.5)
    ax.plot([0,6],[3,3],'k-',lw=1.5)
    ax.plot([0,6],[1,1],'k-',lw=1.5)
    ax.text(6.1, 3.2, r'air ($n_1=1$)', fontsize=9)
    ax.text(6.1, 2, r'film ($n_2$)', fontsize=9)
    ax.text(6.1, 0.5, r'glass ($n_3$)', fontsize=9)
    # Incident ray
    ax.annotate('',xy=(2,3),xytext=(1.2,4.5),
                arrowprops=dict(arrowstyle='->',color='k',lw=1.3))
    # Reflected ray 1 (phase shift π)
    ax.annotate('',xy=(2.5,4.5),xytext=(2,3),
                arrowprops=dict(arrowstyle='->',color='k',lw=1.3))
    ax.text(2.6, 4.2, r'$r_1$: phase $\pi$', fontsize=8)
    # Refracted to bottom, reflected
    ax.plot([2,2.5],[3,1],'k-',lw=1.1,ls='--')
    ax.annotate('',xy=(3,3),xytext=(2.5,1),
                arrowprops=dict(arrowstyle='->',color='k',lw=1.1))
    ax.annotate('',xy=(3.5,4.5),xytext=(3,3),
                arrowprops=dict(arrowstyle='->',color='k',lw=1.1))
    ax.text(3.6, 4.2, r'$r_2$: optical path $2n_2 t$', fontsize=8)
    # Thickness
    ax.annotate('', xy=(5,1), xytext=(5,3),
                arrowprops=dict(arrowstyle='<->',color='k',lw=0.8))
    ax.text(5.1, 2, r'$t$', fontsize=10)
    ax.set_title('Thin film interference', fontsize=10)
    fig.tight_layout()
    save(fig,'ch8_q7_thin_film.pdf')

# ═══════════════════════════════════════════════════════════════════════════════
# CHAPTER 9 — Dispersion
# ═══════════════════════════════════════════════════════════════════════════════

def ch9_dispersion_relations():
    """Various dispersion relations."""
    fig, axes = plt.subplots(1, 3, figsize=(11, 3.5))
    k = np.linspace(0, 3, 300)
    for ax, (omega_func, title, label) in zip(axes, [
        (lambda k: k, r'Non-dispersive: $\omega=ck$', r'$\omega=ck$'),
        (lambda k: np.sqrt(1+k**2), r'Klein–Gordon: $\omega^2=\omega_s^2+c^2k^2$',
         r'$\omega^2=1+k^2$'),
        (lambda k: 2*np.abs(np.sin(k/2)), r'Beaded string: $\omega=2\omega_0|\sin(ka/2)|$',
         r'$\omega=2|\sin(k/2)|$')]):
        omega = omega_func(k)
        ax.plot(k, omega, 'k-', lw=1.5, label=label)
        # Phase velocity slope
        k0 = 1.5; o0 = omega_func(k0)
        ax.plot([0,k0],[0,o0],'k--',lw=0.8,alpha=0.7)
        ax.scatter([k0],[o0],c='k',s=30,zorder=5)
        ax.set_xlabel(r'$k$',fontsize=10); ax.set_ylabel(r'$\omega$',fontsize=10)
        ax.set_title(title,fontsize=9)
        ax.legend(fontsize=8,frameon=False)
        ax.tick_params(which='both',direction='in')
    fig.suptitle('Dispersion relations: phase velocity = slope of dashed line; group = tangent',
                 fontsize=9, y=1.01)
    fig.tight_layout()
    save(fig,'ch9_q1_dispersion_relations.pdf')

def ch9_evanescent():
    """Evanescent wave below cutoff."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
    # Left: dispersion with cutoff
    k_real = np.linspace(0, 3, 300)
    omega0 = 1.0; c = 1.0
    omega = np.sqrt(omega0**2 + c**2*k_real**2)
    axes[0].plot(k_real, omega, 'k-', lw=1.5, label=r'Propagating: $\omega>\omega_c$')
    # Evanescent region (imaginary k)
    kappa = np.linspace(0, 2, 200)  # decay constant
    omega_evan = np.sqrt(omega0**2 - c**2*kappa**2)
    valid = omega0**2 - c**2*kappa**2 >= 0
    axes[0].plot(-kappa[valid], omega_evan[valid], 'k--', lw=1.5, label=r'Evanescent: $\omega<\omega_c$')
    axes[0].axhline(omega0, color='k', lw=0.6, ls=':')
    axes[0].text(0.1, omega0+0.05, r'$\omega_c$', fontsize=10)
    axes[0].set_xlabel(r'$\mathrm{Re}(k)$ or $-\kappa$', fontsize=9)
    axes[0].set_ylabel(r'$\omega$', fontsize=10)
    axes[0].set_title('Propagating vs evanescent', fontsize=10)
    axes[0].legend(fontsize=8, frameon=False); axes[0].tick_params(which='both',direction='in')
    # Right: evanescent wave spatial decay
    x = np.linspace(0, 6, 400)
    for kappa_val, ls in [(0.5,'k-'),(1.0,'k--'),(2.0,'k:')]:
        y = np.exp(-kappa_val*x)*np.cos(2*x)
        axes[1].plot(x, y, ls, lw=1.2, label=fr'$\kappa={kappa_val}$')
    axes[1].axhline(0, color='k', lw=0.4)
    axes[1].set_xlabel(r'$x$', fontsize=10)
    axes[1].set_ylabel(r'$\psi(x) = e^{-\kappa x}\cos(k_0 x)$', fontsize=10)
    axes[1].set_title('Evanescent wave spatial decay', fontsize=10)
    axes[1].legend(fontsize=9, frameon=False); axes[1].tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch9_q3_evanescent.pdf')

def ch9_wave_packet():
    """Wave packet spreading in dispersive medium."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
    x = np.linspace(-20, 20, 2000)
    sigma0 = 2.0; k0 = 3.0
    for t, ls in [(0,'k-'),(2,'k--'),(5,'k:')]:
        # Gaussian packet with quadratic dispersion omega = k^2/2 (quantum)
        sigma_t = sigma0*np.sqrt(1 + (t/sigma0**2)**2)
        envelope = (sigma0/sigma_t)*np.exp(-x**2/(2*sigma_t**2))
        axes[0].plot(x, envelope, ls, lw=1.2, label=f't={t}')
    axes[0].set_xlabel(r'$x$', fontsize=10); axes[0].set_ylabel('Envelope', fontsize=10)
    axes[0].set_title('Wave packet spreading ($\omega=k^2/2$)', fontsize=10)
    axes[0].legend(fontsize=9, frameon=False); axes[0].tick_params(which='both',direction='in')
    # Width vs time
    t_arr = np.linspace(0, 10, 200)
    width = sigma0*np.sqrt(1 + (t_arr/sigma0**2)**2)
    axes[1].plot(t_arr, width, 'k-', lw=1.4)
    axes[1].axhline(sigma0, color='k', lw=0.5, ls='--')
    axes[1].text(0.3, sigma0+0.1, r'$\sigma_0$', fontsize=10)
    axes[1].set_xlabel(r'$t$', fontsize=10); axes[1].set_ylabel(r'$\sigma(t)$', fontsize=10)
    axes[1].set_title(r'Packet width: $\sigma(t)=\sigma_0\sqrt{1+(t/\sigma_0^2)^2}$', fontsize=10)
    axes[1].tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch9_q5_packet_spread.pdf')

def ch9_group_phase_comparison():
    """Wave packet showing phase vs group velocity."""
    fig, axes = plt.subplots(2, 1, figsize=(8, 4.5), sharex=True)
    x = np.linspace(-15, 25, 3000)
    k0 = 2.0; sigma = 3.0
    # Non-dispersive: omega = c*k, vp = vg = c = 1
    for t, ls, lss in [(0,'k-','-'),(3,'k--','--')]:
        carrier = np.cos(k0*(x - t))
        env = np.exp(-(x-t)**2/(2*sigma**2))
        axes[0].plot(x, env*carrier, ls, lw=1.0, alpha=0.9)
        axes[0].plot(x, env, color='gray', lw=0.5, alpha=0.4, ls=lss)
    axes[0].set_ylabel(r'$\psi$ (non-disp.)', fontsize=9)
    axes[0].set_title(r'Non-dispersive ($v_p=v_g=c$): carrier and envelope move together',fontsize=9)
    axes[0].tick_params(which='both',direction='in'); axes[0].axhline(0,color='k',lw=0.3)
    # Dispersive: omega = sqrt(1+k^2), so vp > vg at k0=2
    o0 = np.sqrt(1 + k0**2)
    vp = o0/k0
    vg = k0/o0
    for t, ls, lss in [(0,'k-','-'),(3,'k--','--')]:
        carrier = np.cos(k0*x - o0*t)
        env = np.exp(-(x-vg*t)**2/(2*sigma**2))
        axes[1].plot(x, env*carrier, ls, lw=1.0, alpha=0.9)
        axes[1].plot(x, env, color='gray', lw=0.5, alpha=0.4, ls=lss)
    axes[1].set_ylabel(r'$\psi$ (dispersive)', fontsize=9)
    axes[1].set_xlabel(r'$x$', fontsize=10)
    axes[1].set_title(fr'Dispersive ($v_g={vg:.2f}<v_p={vp:.2f}$): carrier slips through envelope',
                      fontsize=9)
    axes[1].tick_params(which='both',direction='in'); axes[1].axhline(0,color='k',lw=0.3)
    fig.tight_layout()
    save(fig,'ch9_q4_phase_vs_group.pdf')

# ═══════════════════════════════════════════════════════════════════════════════
# CHAPTER 10 — Advanced Topics
# ═══════════════════════════════════════════════════════════════════════════════

def ch10_2d_membrane():
    """2D membrane normal modes."""
    from matplotlib import cm
    fig, axes = plt.subplots(1, 3, figsize=(11, 3.5))
    x = np.linspace(0, np.pi, 60)
    y = np.linspace(0, np.pi, 60)
    X, Y = np.meshgrid(x, y)
    modes = [(1,1,'(1,1)'),(1,2,'(1,2)'),(2,2,'(2,2)')]
    for ax, (m, n, title) in zip(axes, modes):
        Z = np.sin(m*X)*np.sin(n*Y)
        c = ax.contourf(X, Y, Z, levels=20, cmap='gray')
        ax.contour(X, Y, Z, levels=[0], colors='k', linewidths=1.0)
        ax.set_title(fr'Mode $({m},{n})$: $f_{{mn}}=\frac{{c}}{{2L}}\sqrt{{m^2+n^2}}$',fontsize=9)
        ax.set_xlabel(r'$x/L$',fontsize=9); ax.set_ylabel(r'$y/L$',fontsize=9)
        ax.set_aspect('equal'); ax.tick_params(which='both',direction='in')
    fig.suptitle('2D rectangular membrane: mode shapes (dark = nodes)', fontsize=10, y=1.0)
    fig.tight_layout()
    save(fig,'ch10_q1_2d_modes.pdf')

def ch10_seismic():
    """Seismic P and S wave arrivals."""
    fig, axes = plt.subplots(2, 1, figsize=(8, 4.5), sharex=True)
    t = np.linspace(0, 15, 3000)
    # P wave arrives at t=5, S at t=8 (P faster)
    def arrival(t, t_arr, f, decay=0.5):
        env = np.where(t>t_arr, np.exp(-decay*(t-t_arr)), 0)
        return env*np.sin(2*np.pi*f*(t-t_arr))
    P = arrival(t, 5, 2.0, 0.4)
    S = arrival(t, 8, 1.0, 0.3)
    surface = arrival(t, 10, 0.5, 0.15)
    axes[0].plot(t, P+S, 'k-', lw=1.1)
    axes[0].axvline(5, color='k', lw=0.7, ls=':', label='P arrival')
    axes[0].axvline(8, color='k', lw=0.7, ls='--', label='S arrival')
    axes[0].legend(fontsize=8, frameon=False, loc='upper right')
    axes[0].set_ylabel('Ground motion', fontsize=10)
    axes[0].set_title('Seismogram: P and S waves', fontsize=10)
    axes[0].tick_params(which='both',direction='in')
    axes[1].plot(t, surface, 'k-', lw=1.1)
    axes[1].axvline(10, color='k', lw=0.7, ls='-.', label='Surface wave')
    axes[1].legend(fontsize=8, frameon=False)
    axes[1].set_ylabel('Ground motion', fontsize=10)
    axes[1].set_xlabel(r'$t$ (s)', fontsize=10)
    axes[1].set_title('Surface (Rayleigh) wave', fontsize=10)
    axes[1].tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch10_q3_seismic.pdf')

def ch10_shock_wave():
    """Shock wave (Mach cone) for supersonic sources."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
    # Cherenkov-like diagram: M=1.5
    ax = axes[0]
    ax.set_xlim(-1, 7); ax.set_ylim(-4, 4); ax.set_aspect('equal'); ax.axis('off')
    v_s, v_w = 1.5, 1.0
    t_now = 4.0; n = 8
    for i in range(n):
        t_e = i*t_now/(n-1)
        x_e = v_s*t_e
        r = v_w*(t_now - t_e)
        if r > 0.05:
            circle = plt.Circle((x_e,0), r, fill=False, ec='k', lw=0.6, alpha=0.7)
            ax.add_patch(circle)
    x_now = v_s*t_now
    ax.plot(x_now, 0, 'ko', ms=7)
    alpha = np.arcsin(v_w/v_s)
    L = 3.5
    ax.plot([x_now, x_now-L*np.cos(alpha)],[0, L*np.sin(alpha)],'k-',lw=1.8)
    ax.plot([x_now, x_now-L*np.cos(alpha)],[0,-L*np.sin(alpha)],'k-',lw=1.8)
    ax.text(3.5, 2.5, fr'$M={v_s/v_w}$', fontsize=11)
    ax.text(3.5, -3.0, fr'$\sin\alpha = 1/M$', fontsize=10)
    ax.set_title(f'Mach cone ($M=1.5$)', fontsize=10)
    # Mach angle vs Mach number
    ax2 = axes[1]
    M = np.linspace(1.01, 5, 300)
    alpha_deg = np.degrees(np.arcsin(1/M))
    ax2.plot(M, alpha_deg, 'k-', lw=1.4)
    ax2.set_xlabel('Mach number $M$', fontsize=10)
    ax2.set_ylabel(r'Half-angle $\alpha$ (°)', fontsize=10)
    ax2.set_title(r'Mach angle: $\alpha = \arcsin(1/M)$', fontsize=10)
    ax2.tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch10_q5_shock.pdf')

def ch10_wave_power():
    """Power and intensity of waves: 1/r^2 spreading."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
    r = np.linspace(0.5, 10, 300)
    I1 = 1/r**2  # 3D spherical
    I2 = 1/r     # 2D cylindrical
    axes[0].plot(r, I1, 'k-', lw=1.4, label=r'Spherical: $I\propto 1/r^2$')
    axes[0].plot(r, I2, 'k--', lw=1.4, label=r'Cylindrical: $I\propto 1/r$')
    axes[0].set_xlabel(r'$r$ (m)', fontsize=10)
    axes[0].set_ylabel(r'Intensity $I$', fontsize=10)
    axes[0].set_title('Intensity vs distance', fontsize=10)
    axes[0].legend(fontsize=9, frameon=False); axes[0].tick_params(which='both',direction='in')
    # dB scale
    I_dB = 10*np.log10(I1/I1[0])
    axes[1].plot(r, I_dB, 'k-', lw=1.4)
    axes[1].set_xlabel(r'$r$ (m)', fontsize=10)
    axes[1].set_ylabel(r'Level (dB)', fontsize=10)
    axes[1].set_title('Intensity level vs distance (3D)', fontsize=10)
    axes[1].tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch10_q8_power_spread.pdf')

if __name__ == '__main__':
    print("Generating Ch6–10 figures...")
    ch6_refl_trans_coeffs(); ch6_doppler_cases(); ch6_mach_cone()
    ch6_standing_wave_string(); ch6_phase_velocity_group()
    ch7_em_field_geometry(); ch7_polarization_states()
    ch7_brewster_angle(); ch7_poynting()
    ch8_double_slit(); ch8_n_slit(); ch8_single_slit()
    ch8_huygens(); ch8_thin_film()
    ch9_dispersion_relations(); ch9_evanescent(); ch9_wave_packet()
    ch9_group_phase_comparison()
    ch10_2d_membrane(); ch10_seismic(); ch10_shock_wave(); ch10_wave_power()
    print("Done.")
