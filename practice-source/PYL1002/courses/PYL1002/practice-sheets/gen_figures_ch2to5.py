#!/usr/bin/env python3
"""Generate figures for Chapters 2–5 of PYL1002."""
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyArrowPatch, Ellipse, Rectangle, Circle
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
# CHAPTER 2 — Normal Modes
# ═══════════════════════════════════════════════════════════════════════════════

def ch2_two_mass_modes():
    """In-phase and out-of-phase normal modes of two-mass system."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 2.8))
    for ax, label, x1, x2, title in [
        (axes[0], 'In-phase (symmetric)', 0.6, 0.6, r'Mode 1: $\omega_1=\sqrt{k/m}$'),
        (axes[1], 'Out-of-phase (antisymmetric)', 0.6, -0.6, r'Mode 2: $\omega_2=\sqrt{3k/m}$')]:
        ax.set_xlim(0, 14); ax.set_ylim(-1.2, 1.2); ax.axis('off')
        # Wall left
        ax.fill_between([0,0.2],[-1,1],color='gray',alpha=0.5)
        ax.plot([0.2,0.2],[-1,1],'k-',lw=1.5)
        # Spring k
        xs=np.linspace(0.2,3,50); ys=0.2*np.sin(np.linspace(0,8*np.pi,50))
        ax.plot(xs,ys,'k-',lw=1.1); ax.text(1.6,0.45,'k',fontsize=10)
        # Mass 1
        rect1=Rectangle((3+x1-0.4,-0.35),0.8,0.7,fc='lightgray',ec='k',lw=1.1)
        ax.add_patch(rect1); ax.text(3+x1,0,'m',ha='center',va='center',fontsize=10)
        # Arrow for x1
        ax.annotate('',xy=(3+x1+0.05+0.6,0),xytext=(3+x1+0.05,0),
                    arrowprops=dict(arrowstyle='->' if x1>0 else '<-',color='k',lw=1.0))
        # Spring coupling
        x_start=3+x1+0.4; x_end=7+x2-0.4
        xs2=np.linspace(x_start,x_end,50); ys2=0.2*np.sin(np.linspace(0,8*np.pi,50))
        ax.plot(xs2,ys2,'k-',lw=1.1); ax.text((x_start+x_end)/2,0.45,'k',fontsize=10)
        # Mass 2
        rect2=Rectangle((7+x2-0.4,-0.35),0.8,0.7,fc='lightgray',ec='k',lw=1.1)
        ax.add_patch(rect2); ax.text(7+x2,0,'m',ha='center',va='center',fontsize=10)
        # Arrow for x2
        ax.annotate('',xy=(7+x2+0.05+(0.6 if x2>0 else -0.6),0),xytext=(7+x2+0.05,0),
                    arrowprops=dict(arrowstyle='->' if x2>0 else '<-',color='k',lw=1.0))
        # Spring to wall right
        x_s=7+x2+0.4; x_e=11.5
        xs3=np.linspace(x_s,x_e,50); ys3=0.2*np.sin(np.linspace(0,8*np.pi,50))
        ax.plot(xs3,ys3,'k-',lw=1.1); ax.text((x_s+x_e)/2,0.45,'k',fontsize=10)
        # Wall right
        ax.fill_between([11.5,11.7],[-1,1],color='gray',alpha=0.5)
        ax.plot([11.5,11.5],[-1,1],'k-',lw=1.5)
        ax.set_title(title,fontsize=10)
    fig.suptitle('Normal modes of two equal masses on three equal springs',fontsize=10,y=1.0)
    fig.tight_layout()
    save(fig,'ch2_q1_normal_modes.pdf')

def ch2_three_mass_modes():
    """Three masses, three normal-mode shapes."""
    fig, axes = plt.subplots(3,1,figsize=(7,5))
    modes = [
        ([1,  np.sqrt(2), 1],  r'Mode 1: $\omega_1^2=(2-\sqrt{2})k/m$'),
        ([1,  0,         -1],  r'Mode 2: $\omega_2^2=2k/m$'),
        ([1, -np.sqrt(2), 1],  r'Mode 3: $\omega_3^2=(2+\sqrt{2})k/m$'),
    ]
    positions = [1.5, 3.5, 5.5]  # equilibrium x-positions
    for ax, (amps, title) in zip(axes, modes):
        ax.set_xlim(0, 7); ax.set_ylim(-0.8, 0.8); ax.axis('off')
        # Walls
        for xw, side in [(0.0, 'left'), (6.8, 'right')]:
            ax.fill_between([xw, xw+0.15*(1 if side=='left' else -1)],[-0.6,0.6],
                            color='gray',alpha=0.4)
        # Masses and displacement arrows
        A = max(abs(a) for a in amps)
        scale = 0.4/A
        for i,(xeq,amp) in enumerate(zip(positions,amps)):
            d = amp*scale
            rect=Rectangle((xeq+d-0.25,-0.22),0.5,0.44,fc='lightgray',ec='k',lw=1.0)
            ax.add_patch(rect)
            ax.text(xeq+d,0,f'm',ha='center',va='center',fontsize=8)
            if abs(d)>0.02:
                ax.annotate('',xy=(xeq+d*1.5+0.05,0.0),xytext=(xeq,0.0),
                            arrowprops=dict(arrowstyle='->' if d>0 else '<-',
                                           color='k',lw=0.9))
        ax.set_title(title,fontsize=9,pad=1)
    fig.suptitle('Normal-mode shapes: three masses on four equal springs',fontsize=9)
    fig.tight_layout()
    save(fig,'ch2_q2_three_mass_modes.pdf')

def ch2_dispersion_beaded():
    """Dispersion relation for beaded string (N masses)."""
    fig, ax = plt.subplots(figsize=(5,3.5))
    ka = np.linspace(0, np.pi, 300)
    omega0 = 1.0
    omega = 2*omega0*np.abs(np.sin(ka/2))
    ax.plot(ka/np.pi, omega/omega0, 'k-', lw=1.5, label=r'$\omega=2\omega_0|\sin(ka/2)|$')
    # Linear (continuum) limit
    ax.plot(ka/np.pi, ka/np.pi * omega0, 'k--', lw=1.0, label=r'Continuum: $\omega=ck$')
    ax.axhline(2*omega0, color='k', lw=0.6, ls=':')
    ax.text(0.5, 2*omega0+0.05, r'$2\omega_0$ (cutoff)', fontsize=9)
    ax.set_xlabel(r'$ka/\pi$', fontsize=10)
    ax.set_ylabel(r'$\omega/\omega_0$', fontsize=10)
    ax.set_title('Dispersion: beaded string', fontsize=10)
    ax.legend(fontsize=9, frameon=False)
    ax.set_xlim(0,1); ax.set_ylim(0,2.4)
    ax.tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch2_q5_beaded_dispersion.pdf')

def ch2_beat_pattern():
    """Beat pattern from two normal modes."""
    fig, axes = plt.subplots(3,1,figsize=(7,5),sharex=True)
    t = np.linspace(0, 4*np.pi, 1000)
    omega1 = 1.0
    omega2 = np.sqrt(3)*omega1
    x1 = 0.5*(np.cos(omega1*t) + np.cos(omega2*t))
    x2 = 0.5*(np.cos(omega1*t) - np.cos(omega2*t))
    xCM = 0.5*(x1+x2)
    xrel = x1-x2
    axes[0].plot(t, x1, 'k-', lw=1.2)
    axes[0].set_ylabel(r'$x_1(t)$', fontsize=10)
    axes[0].axhline(0, color='k', lw=0.4)
    axes[1].plot(t, x2, 'k-', lw=1.2)
    axes[1].set_ylabel(r'$x_2(t)$', fontsize=10)
    axes[1].axhline(0, color='k', lw=0.4)
    axes[2].plot(t, x1-x2, 'k--', lw=1.0, label=r'$x_1-x_2$')
    axes[2].plot(t, x1+x2, 'k-', lw=1.0, label=r'$x_1+x_2$')
    axes[2].set_ylabel('Normal coords', fontsize=9)
    axes[2].set_xlabel(r'$t$ (rad/$\omega_1$)', fontsize=10)
    axes[2].legend(fontsize=8, frameon=False)
    axes[2].axhline(0, color='k', lw=0.4)
    for ax in axes: ax.tick_params(which='both',direction='in')
    fig.suptitle(r'Response from IC: $x_1(0)=A,\ x_2(0)=0$', fontsize=10)
    fig.tight_layout()
    save(fig,'ch2_q3_beat_response.pdf')

def ch2_normal_coords():
    """Energy partition between normal modes."""
    fig, ax = plt.subplots(figsize=(5.5, 3.5))
    t = np.linspace(0, 6*np.pi, 500)
    omega1, omega2 = 1.0, np.sqrt(3)
    # Total energy of each mode (constant)
    E1 = 0.5*(1.0)**2  # half each
    E2 = 0.5*(1.0)**2
    q1 = np.cos(omega1*t)
    q2 = np.cos(omega2*t)
    KE1 = 0.5*omega1**2*np.sin(omega1*t)**2
    PE1 = 0.5*omega1**2*np.cos(omega1*t)**2
    ax.plot(t, KE1+PE1, 'k-', lw=1.3, label=r'$E_{\rm mode1}$')
    ax.plot(t, 0.5*omega2**2*np.sin(omega2*t)**2 + 0.5*omega2**2*np.cos(omega2*t)**2,
            'k--', lw=1.3, label=r'$E_{\rm mode2}$')
    ax.set_xlabel(r'$t$', fontsize=10)
    ax.set_ylabel('Energy (arbitrary)', fontsize=10)
    ax.set_title('Mode energies are conserved independently', fontsize=9)
    ax.legend(fontsize=9, frameon=False)
    ax.tick_params(which='both', direction='in')
    fig.tight_layout()
    save(fig,'ch2_q4_mode_energies.pdf')

# ═══════════════════════════════════════════════════════════════════════════════
# CHAPTER 3 — Fourier Analysis
# ═══════════════════════════════════════════════════════════════════════════════

def ch3_square_wave_approx():
    """Fourier series approximation of a square wave."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
    x = np.linspace(-np.pi, np.pi, 1000)
    sq = np.sign(np.sin(x))
    colors = ['k-','k--','k:','k-.']
    ax = axes[0]
    for n_terms, ls in zip([1,3,7,21], colors):
        f = np.zeros_like(x)
        for n in range(1, n_terms+1, 2):
            f += (4/(n*np.pi))*np.sin(n*x)
        ax.plot(x, f, ls, lw=1.1, label=f'N={n_terms}')
    ax.plot(x, sq, 'gray', lw=0.8, alpha=0.5, label='exact')
    ax.set_xlabel(r'$x$', fontsize=10); ax.set_ylabel(r'$f(x)$', fontsize=10)
    ax.set_title('Fourier series: square wave', fontsize=10)
    ax.legend(fontsize=8, frameon=False, ncol=2)
    ax.set_xlim(-np.pi, np.pi); ax.tick_params(which='both',direction='in')

    # Power spectrum
    ax2 = axes[1]
    ns = np.arange(1, 22, 2)
    cn = 4/(ns*np.pi)
    ax2.stem(ns, cn**2, linefmt='k-', markerfmt='ko', basefmt='k-')
    ax2.set_xlabel(r'Harmonic $n$', fontsize=10)
    ax2.set_ylabel(r'$|c_n|^2$', fontsize=10)
    ax2.set_title('Power spectrum', fontsize=10)
    ax2.tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch3_q1_fourier_square.pdf')

def ch3_triangle_wave():
    """Triangle wave Fourier series."""
    fig, ax = plt.subplots(figsize=(5.5, 3.5))
    x = np.linspace(-np.pi, np.pi, 1000)
    for n_terms, ls in zip([1,3,5,9], ['k-','k--','k:','k-.']):
        f = np.zeros_like(x)
        for n in range(1, n_terms+1, 2):
            f += (8/(n**2*np.pi**2))*((-1)**((n-1)//2))*np.cos(n*x)
        ax.plot(x, f, ls, lw=1.1, label=f'N={n_terms}')
    # exact triangle
    tri = 1 - 2*np.abs(x)/np.pi
    ax.plot(x, tri, 'gray', lw=0.8, alpha=0.5, label='exact')
    ax.set_xlabel(r'$x$', fontsize=10); ax.set_ylabel(r'$f(x)$', fontsize=10)
    ax.set_title('Fourier series: triangle wave', fontsize=10)
    ax.legend(fontsize=8, frameon=False)
    ax.tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch3_q2_fourier_triangle.pdf')

def ch3_gaussian_transform():
    """Fourier transform of a Gaussian."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
    x = np.linspace(-6, 6, 1000)
    for sigma, ls in [(0.5,'k-'),(1.0,'k--'),(2.0,'k:')]:
        gx = np.exp(-x**2/(2*sigma**2))
        k = np.linspace(-6,6,1000)
        gk = sigma*np.sqrt(2*np.pi)*np.exp(-sigma**2*k**2/2)
        axes[0].plot(x, gx, ls, lw=1.2, label=fr'$\sigma={sigma}$')
        axes[1].plot(k, gk, ls, lw=1.2, label=fr'$\sigma={sigma}$')
    for ax, xl, yl, t in [
        (axes[0], r'$x$', r'$f(x)=e^{-x^2/2\sigma^2}$', 'Gaussian in position space'),
        (axes[1], r'$k$', r'$\tilde{f}(k)=\sigma\sqrt{2\pi}\,e^{-\sigma^2k^2/2}$',
         'Gaussian in $k$-space')]:
        ax.set_xlabel(xl,fontsize=10); ax.set_ylabel(yl,fontsize=9)
        ax.set_title(t,fontsize=10); ax.legend(fontsize=8,frameon=False)
        ax.tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch3_q4_gaussian_transform.pdf')

def ch3_uncertainty():
    """Uncertainty principle: Δx·Δk."""
    fig, ax = plt.subplots(figsize=(5, 3.5))
    sigmas = np.linspace(0.2, 3.0, 100)
    delta_x = sigmas          # std dev of position Gaussian
    delta_k = 1.0/sigmas      # std dev of k-space Gaussian
    ax.plot(sigmas, delta_x*delta_k, 'k-', lw=1.5)
    ax.axhline(0.5, color='k', lw=0.7, ls='--', label=r'$\Delta x\,\Delta k = \frac{1}{2}$ (minimum)')
    ax.set_xlabel(r'$\sigma_x$ (position width)', fontsize=10)
    ax.set_ylabel(r'$\Delta x \cdot \Delta k$', fontsize=10)
    ax.set_title('Uncertainty product for Gaussian packets', fontsize=10)
    ax.legend(fontsize=9, frameon=False)
    ax.tick_params(which='both', direction='in')
    fig.tight_layout()
    save(fig,'ch3_q6_uncertainty.pdf')

def ch3_dirichlet():
    """Dirichlet kernel / Gibbs phenomenon."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
    x = np.linspace(-np.pi+0.001, np.pi-0.001, 2000)
    # Gibbs overshoot near discontinuity
    for N, ls in [(5,'k:'),(15,'k--'),(50,'k-')]:
        f = 0.5 + sum(np.sin(n*x)/n for n in range(1,N+1))*(1/np.pi)
        axes[0].plot(x, f*np.pi, ls, lw=1.1, label=f'N={N}')
    axes[0].axhline(np.pi/2, color='gray', lw=0.7, ls='-', alpha=0.5)
    axes[0].set_xlabel(r'$x$', fontsize=10); axes[0].set_ylabel(r'$f(x)$', fontsize=10)
    axes[0].set_title('Gibbs phenomenon near step', fontsize=10)
    axes[0].legend(fontsize=8, frameon=False)
    axes[0].tick_params(which='both',direction='in')

    # Parseval's: partial sum energy convergence
    ns = np.arange(1, 100)
    partial = np.cumsum(2.0/ns**2)  # sum |c_n|^2 for square wave
    axes[1].plot(ns, partial, 'k-', lw=1.3)
    axes[1].axhline(np.pi**2/8, color='k', lw=0.8, ls='--',
                    label=r'$\pi^2/8$ (Parseval)')
    axes[1].set_xlabel(r'Terms $N$', fontsize=10)
    axes[1].set_ylabel(r'$\sum_{n=1,3,...}^{N} |c_n|^2$', fontsize=10)
    axes[1].set_title("Parseval's theorem: energy convergence", fontsize=10)
    axes[1].legend(fontsize=9, frameon=False)
    axes[1].tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch3_q7_parseval.pdf')

# ═══════════════════════════════════════════════════════════════════════════════
# CHAPTER 4 — Transverse Waves on a String
# ═══════════════════════════════════════════════════════════════════════════════

def ch4_wave_snapshot():
    """Snapshot of a travelling wave at two times."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 3.2), sharey=True)
    x = np.linspace(0, 4*np.pi, 500)
    k, v = 1.0, 1.0
    for ax, t, lbl in [(axes[0], 0, r'$t=0$'), (axes[1], 1.5, r'$t=1.5\;s$')]:
        y = np.sin(k*x - v*k*t)
        ax.plot(x, y, 'k-', lw=1.4)
        ax.axhline(0, color='k', lw=0.4)
        ax.set_xlabel(r'$x$ (m)', fontsize=10)
        ax.set_title(fr'Travelling wave: {lbl}', fontsize=10)
        ax.set_ylim(-1.4, 1.4)
        # Mark wavelength
        ax.annotate('', xy=(2*np.pi, 1.2), xytext=(0, 1.2),
                    arrowprops=dict(arrowstyle='<->',color='k',lw=0.8))
        ax.text(np.pi, 1.3, r'$\lambda$', ha='center', fontsize=10)
        ax.tick_params(which='both',direction='in')
    axes[0].set_ylabel(r'$\psi(x,t)$', fontsize=10)
    fig.tight_layout()
    save(fig,'ch4_q1_wave_snapshot.pdf')

def ch4_standing_wave():
    """Standing wave with nodes and antinodes."""
    fig, ax = plt.subplots(figsize=(6, 3.5))
    x = np.linspace(0, np.pi, 500)
    t_vals = [0, np.pi/4, np.pi/2, 3*np.pi/4]
    ls_list = ['k-','k--','k:','k-.']
    for t, ls in zip(t_vals, ls_list):
        y = np.sin(2*x)*np.cos(t)
        ax.plot(x, y, ls, lw=1.2, label=fr'$t={t:.2f}$')
    ax.axhline(0, color='k', lw=0.5)
    # Mark nodes
    for xn in [0, np.pi/2, np.pi]:
        ax.axvline(xn, color='k', lw=0.5, ls=':')
        ax.text(xn, -1.25, 'N', ha='center', fontsize=9)
    # Mark antinodes
    for xa in [np.pi/4, 3*np.pi/4]:
        ax.text(xa, 1.15, 'A', ha='center', fontsize=9)
    ax.set_xlabel(r'$x$', fontsize=10)
    ax.set_ylabel(r'$\psi(x,t) = \sin(2x)\cos(\omega t)$', fontsize=10)
    ax.set_title('Standing wave: nodes (N) and antinodes (A)', fontsize=10)
    ax.legend(fontsize=8, frameon=False, ncol=2)
    ax.tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch4_q3_standing_wave.pdf')

def ch4_string_tension():
    """String segment under tension: derivation diagram."""
    fig, ax = plt.subplots(figsize=(6, 3.0))
    ax.set_xlim(0, 10); ax.set_ylim(-1, 2.5); ax.axis('off')
    # String curve
    x = np.linspace(1, 9, 200)
    y = 0.4*np.sin(0.8*x - 1.5) + 0.5
    ax.plot(x, y, 'k-', lw=2.0)
    # Mark segment dx
    idx1, idx2 = 80, 115
    ax.plot([x[idx1],x[idx2]],[y[idx1],y[idx2]],'k-',lw=3.5,alpha=0.4)
    ax.axvline(x[idx1],color='k',lw=0.5,ls='--',ymin=0.1,ymax=0.6)
    ax.axvline(x[idx2],color='k',lw=0.5,ls='--',ymin=0.1,ymax=0.65)
    ax.text(x[idx1]-0.1,-0.4,'$x$',ha='center',fontsize=10)
    ax.text(x[idx2]+0.1,-0.4,'$x+dx$',ha='center',fontsize=10)
    ax.annotate('$dx$',xy=((x[idx1]+x[idx2])/2,-0.6),ha='center',fontsize=10)
    # Tension vectors
    dx1=x[idx1+1]-x[idx1]; dy1=y[idx1+1]-y[idx1]
    angle1=np.arctan2(dy1,dx1)
    ax.annotate('',xy=(x[idx1]-1.0,y[idx1]-1.0*np.tan(angle1)),xytext=(x[idx1],y[idx1]),
                arrowprops=dict(arrowstyle='->', color='k', lw=1.3))
    ax.text(x[idx1]-1.3,y[idx1]-1.0*np.tan(angle1)-0.2,r'$T$',fontsize=10)
    dx2=x[idx2]-x[idx2-1]; dy2=y[idx2]-y[idx2-1]
    angle2=np.arctan2(dy2,dx2)
    ax.annotate('',xy=(x[idx2]+1.0,y[idx2]+1.0*np.tan(angle2)),xytext=(x[idx2],y[idx2]),
                arrowprops=dict(arrowstyle='->', color='k', lw=1.3))
    ax.text(x[idx2]+0.8,y[idx2]+1.0*np.tan(angle2)+0.1,r'$T$',fontsize=10)
    ax.set_title(r'String segment: net transverse force $\approx T\,dx\,\partial^2\psi/\partial x^2$',fontsize=10)
    fig.tight_layout()
    save(fig,'ch4_q2_string_tension.pdf')

def ch4_impedance():
    """Reflection/transmission at impedance mismatch."""
    fig, axes = plt.subplots(1,2,figsize=(9,3.5))
    x = np.linspace(-4*np.pi, 4*np.pi, 2000)
    # Left side: incident + reflected; right: transmitted
    Z1, Z2 = 1.0, 2.5
    R = (Z1-Z2)/(Z1+Z2)
    T_coef = 2*Z1/(Z1+Z2)  # displacement transmission
    k = 1.0
    # At t=0
    ax = axes[0]
    left_mask = x < 0; right_mask = x >= 0
    incident = np.where(left_mask, np.sin(k*x), 0)
    reflected = np.where(left_mask, R*np.sin(-k*x), 0)
    transmitted = np.where(right_mask, T_coef*np.sin(k*x), 0)
    ax.plot(x[left_mask], (incident+reflected)[left_mask], 'k-', lw=1.3, label='inc.+refl.')
    ax.plot(x[right_mask], transmitted[right_mask], 'k--', lw=1.3, label='transmitted')
    ax.axvline(0, color='k', lw=0.8, ls='-')
    ax.text(-0.3, 1.1, r'$Z_1$', ha='right', fontsize=10)
    ax.text(0.3, 1.1, r'$Z_2$', ha='left', fontsize=10)
    ax.set_xlabel(r'$x$',fontsize=10); ax.set_ylabel(r'$\psi$',fontsize=10)
    ax.set_title(r'Impedance mismatch ($Z_2>Z_1$)',fontsize=10)
    ax.legend(fontsize=8, frameon=False); ax.tick_params(which='both',direction='in')
    # R and T vs Z2/Z1
    ax2 = axes[1]
    ratio = np.linspace(0.1, 10, 300)
    R_vals = (1-ratio)/(1+ratio)
    T_vals = 2/(1+ratio)
    ax2.plot(ratio, R_vals, 'k-', lw=1.3, label=r'$R=(Z_1-Z_2)/(Z_1+Z_2)$')
    ax2.plot(ratio, T_vals, 'k--', lw=1.3, label=r'$T=2Z_1/(Z_1+Z_2)$')
    ax2.axhline(0, color='k', lw=0.4)
    ax2.axvline(1, color='k', lw=0.4, ls=':')
    ax2.set_xlabel(r'$Z_2/Z_1$', fontsize=10)
    ax2.set_ylabel('Coefficient', fontsize=10)
    ax2.set_title('Reflection and transmission coefficients', fontsize=10)
    ax2.legend(fontsize=8, frameon=False); ax2.tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch4_q5_impedance.pdf')

def ch4_string_bc():
    """String with fixed and free boundary conditions."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 3.5))
    x = np.linspace(0, np.pi, 300)
    # Fixed-fixed: sin modes
    ax = axes[0]
    for n, ls in [(1,'k-'),(2,'k--'),(3,'k:')]:
        ax.plot(x, np.sin(n*x), ls, lw=1.2, label=f'n={n}')
    ax.set_title('Fixed–fixed string: $\\psi_n=\\sin(n\\pi x/L)$', fontsize=10)
    ax.set_xlabel(r'$x$',fontsize=10); ax.set_ylabel(r'$\psi_n(x)$',fontsize=10)
    ax.axhline(0, color='k', lw=0.4)
    ax.plot([0,0],[-1.1,1.1],'k|',ms=8); ax.plot([np.pi,np.pi],[-1.1,1.1],'k|',ms=8)
    ax.legend(fontsize=9, frameon=False); ax.tick_params(which='both',direction='in')
    # Fixed-free: cos modes with half-integer
    ax2 = axes[1]
    for n, ls in [(1,'k-'),(3,'k--'),(5,'k:')]:
        ax2.plot(x, np.cos((n-0.5)*x), ls, lw=1.2, label=f'n={n}')
    ax2.set_title('Fixed–free string: $\\psi_n=\\cos((2n-1)\\pi x/(2L))$', fontsize=10)
    ax2.set_xlabel(r'$x$',fontsize=10)
    ax2.axhline(0, color='k', lw=0.4)
    ax2.plot([0,0],[-1.1,1.1],'k|',ms=8)
    ax2.legend(fontsize=9, frameon=False); ax2.tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch4_q6_string_bc.pdf')

def ch4_energy_density():
    """Energy density and energy flux of a travelling wave."""
    fig, axes = plt.subplots(2, 1, figsize=(6.5, 4.5), sharex=True)
    x = np.linspace(0, 4*np.pi, 500)
    k = 1.0; A = 1.0
    psi = A*np.sin(k*x)
    # KE density: (1/2)mu*(dpsi/dt)^2 ~ (1/2)mu*omega^2*A^2*cos^2(kx) at t=0
    # PE density: (1/2)T*(dpsi/dx)^2 ~ (1/2)T*k^2*A^2*cos^2(kx)
    # For non-dispersive wave, v=omega/k, T=mu*v^2: PE = KE at any instant for traveling wave
    KE = np.cos(k*x)**2
    PE = np.cos(k*x)**2
    axes[0].fill_between(x, KE, 0, alpha=0.3, color='gray')
    axes[0].plot(x, KE, 'k-', lw=1.3, label=r'$u_{KE}=\frac{1}{2}\mu\omega^2 A^2\cos^2(kx)$')
    axes[0].plot(x, PE, 'k--', lw=1.0, label=r'$u_{PE}=\frac{1}{2}Tk^2A^2\cos^2(kx)$')
    axes[0].set_ylabel('Energy density', fontsize=10)
    axes[0].legend(fontsize=8, frameon=False)
    axes[0].tick_params(which='both',direction='in')
    # Power flow (Poynting-like): P = -T*(dpsi/dt)*(dpsi/dx) = mu*v*omega^2*A^2*cos^2 at t=0
    P_flow = KE + PE
    axes[1].plot(x, P_flow, 'k-', lw=1.3)
    axes[1].set_xlabel(r'$x$', fontsize=10)
    axes[1].set_ylabel(r'Power flux $\mathcal{P}$', fontsize=10)
    axes[1].tick_params(which='both',direction='in')
    axes[1].text(2*np.pi, 1.1, r'$\mathcal{P}=\frac{1}{2}\mu\omega^2A^2\,v$', fontsize=9)
    fig.suptitle('Energy density and power flux: travelling wave (at $t=0$)', fontsize=10)
    fig.tight_layout()
    save(fig,'ch4_q8_energy_density.pdf')

# ═══════════════════════════════════════════════════════════════════════════════
# CHAPTER 5 — Longitudinal Waves & Sound
# ═══════════════════════════════════════════════════════════════════════════════

def ch5_long_vs_trans():
    """Longitudinal vs. transverse wave displacement illustration."""
    fig, axes = plt.subplots(2, 1, figsize=(8, 4.5))
    x0 = np.linspace(0, 4*np.pi, 20)
    dx = 0.3*np.sin(x0)
    # Transverse
    ax = axes[0]
    ax.scatter(x0, dx, c='k', s=30, zorder=3)
    ax.plot(x0, dx, 'k-', lw=0.8, alpha=0.5)
    ax.axhline(0, color='k', lw=0.5, ls='--')
    for xi, dxi in zip(x0, dx):
        ax.annotate('',xy=(xi, dxi),xytext=(xi,0),
                    arrowprops=dict(arrowstyle='->', color='gray', lw=0.6))
    ax.set_ylabel(r'Transverse disp. $\psi_T$', fontsize=9)
    ax.set_title('Transverse wave: displacement perpendicular to propagation', fontsize=9)
    ax.set_xlim(-0.5, 4*np.pi+0.5); ax.tick_params(which='both',direction='in')
    # Longitudinal
    ax2 = axes[1]
    x_displaced = x0 + dx
    ax2.scatter(x_displaced, np.zeros_like(x_displaced), c='k', s=30, zorder=3)
    ax2.scatter(x0, np.zeros_like(x0)-0.4, c='gray', s=20, alpha=0.5)
    for xi, xd in zip(x0, x_displaced):
        ax2.annotate('',xy=(xd,-0.1),xytext=(xi,-0.1),
                     arrowprops=dict(arrowstyle='->', color='gray', lw=0.5))
    ax2.set_yticks([-0.4, 0]); ax2.set_yticklabels(['equilib.','displaced'],fontsize=8)
    ax2.set_xlabel(r'$x$', fontsize=10)
    ax2.set_title('Longitudinal wave: displacement along propagation direction', fontsize=9)
    ax2.set_xlim(-0.5, 4*np.pi+0.5); ax2.tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch5_q1_long_vs_trans.pdf')

def ch5_pipe_modes():
    """Acoustic modes in open and closed pipes."""
    fig, axes = plt.subplots(1, 2, figsize=(9, 4.0))
    x = np.linspace(0, 1, 300)
    # Open-open pipe: pressure nodes at both ends, displacement antinodes
    ax = axes[0]
    for n, ls in [(1,'k-'),(2,'k--'),(3,'k:')]:
        p = np.cos(n*np.pi*x)   # pressure antinodes at centre
        ax.plot(x, p, ls, lw=1.2, label=f'n={n}')
    ax.set_title('Open–open pipe\n(pressure modes)', fontsize=10)
    ax.set_xlabel(r'$x/L$', fontsize=10); ax.set_ylabel(r'$p(x)/p_{\max}$', fontsize=10)
    ax.axhline(0,color='k',lw=0.4); ax.legend(fontsize=9,frameon=False)
    ax.plot([0,0],[-1.1,1.1],'k:',lw=0.7); ax.plot([1,1],[-1.1,1.1],'k:',lw=0.7)
    ax.text(0,-1.3,'open',ha='center',fontsize=8); ax.text(1,-1.3,'open',ha='center',fontsize=8)
    ax.tick_params(which='both',direction='in')
    # Closed-open pipe: pressure antinode at closed end, node at open
    ax2 = axes[1]
    for n, ls in [(1,'k-'),(3,'k--'),(5,'k:')]:
        p = np.cos((n)*np.pi*x/2)
        ax2.plot(x, p, ls, lw=1.2, label=f'n={n}')
    ax2.set_title('Closed–open pipe\n(pressure modes, odd harmonics only)', fontsize=10)
    ax2.set_xlabel(r'$x/L$', fontsize=10)
    ax2.axhline(0,color='k',lw=0.4); ax2.legend(fontsize=9,frameon=False)
    ax2.plot([0,0],[-1.1,1.1],'k|',lw=2.0,ms=10)
    ax2.plot([1,1],[-1.1,1.1],'k:',lw=0.7)
    ax2.text(0,-1.3,'closed',ha='center',fontsize=8); ax2.text(1,-1.3,'open',ha='center',fontsize=8)
    ax2.tick_params(which='both',direction='in')
    fig.tight_layout()
    save(fig,'ch5_q3_pipe_modes.pdf')

def ch5_pressure_displacement():
    """Pressure and displacement waves (90° out of phase)."""
    fig, axes = plt.subplots(2,1,figsize=(6.5,4.5),sharex=True)
    x = np.linspace(0, 4*np.pi, 500)
    psi = np.sin(x)   # displacement wave
    p_excess = -np.cos(x)  # pressure excess proportional to -d(psi)/dx for plane wave
    axes[0].plot(x, psi, 'k-', lw=1.4)
    axes[0].axhline(0, color='k', lw=0.5)
    axes[0].set_ylabel(r'Displacement $\psi(x)$', fontsize=10)
    axes[0].set_title('Sound wave: displacement and pressure excess', fontsize=10)
    axes[0].tick_params(which='both',direction='in')
    axes[1].plot(x, p_excess, 'k--', lw=1.4)
    axes[1].axhline(0, color='k', lw=0.5)
    axes[1].set_ylabel(r'Pressure excess $p^\prime(x)$', fontsize=10)
    axes[1].set_xlabel(r'$x$', fontsize=10)
    axes[1].tick_params(which='both',direction='in')
    # Mark 90 degree shift
    axes[0].annotate(r'$\psi \propto \sin(kx-\omega t)$', xy=(np.pi/2, 1.0),
                     xytext=(np.pi/2+0.5, 1.15), fontsize=8)
    axes[1].annotate(r"$p'\propto -\partial\psi/\partial x \propto \cos(kx-\omega t)$",
                     xy=(0, -1.0), xytext=(0.5, -1.2), fontsize=8)
    fig.tight_layout()
    save(fig,'ch5_q4_pressure_displacement.pdf')

def ch5_speed_of_sound():
    """Speed of sound vs temperature."""
    fig, ax = plt.subplots(figsize=(5, 3.5))
    T_C = np.linspace(-50, 100, 200)
    T_K = T_C + 273.15
    gamma, M, R = 1.4, 0.029, 8.314
    v = np.sqrt(gamma*R*T_K/M)
    ax.plot(T_C, v, 'k-', lw=1.5)
    ax.axvline(0, color='k', lw=0.5, ls=':')
    ax.axvline(20, color='k', lw=0.5, ls=':')
    ax.text(0.5, 335, r'$0°C$', fontsize=9)
    ax.text(20.5, 345, r'$20°C$', fontsize=9)
    # Reference points
    v0 = np.sqrt(gamma*R*273.15/M)
    v20 = np.sqrt(gamma*R*293.15/M)
    ax.scatter([0, 20], [v0, v20], c='k', s=40, zorder=5)
    ax.set_xlabel(r'Temperature ($°$C)', fontsize=10)
    ax.set_ylabel(r'Speed of sound $v_s$ (m/s)', fontsize=10)
    ax.set_title(r'Speed of sound in air: $v_s=\sqrt{\gamma RT/M}$', fontsize=10)
    ax.tick_params(which='both', direction='in')
    fig.tight_layout()
    save(fig,'ch5_q5_sound_speed.pdf')

if __name__ == '__main__':
    print("Generating Ch2–5 figures...")
    ch2_two_mass_modes(); ch2_three_mass_modes(); ch2_dispersion_beaded()
    ch2_beat_pattern(); ch2_normal_coords()
    ch3_square_wave_approx(); ch3_triangle_wave(); ch3_gaussian_transform()
    ch3_uncertainty(); ch3_dirichlet()
    ch4_wave_snapshot(); ch4_string_tension(); ch4_standing_wave()
    ch4_impedance(); ch4_string_bc(); ch4_energy_density()
    ch5_long_vs_trans(); ch5_pipe_modes(); ch5_pressure_displacement()
    ch5_speed_of_sound()
    print("Done.")
