export class ROICalculator {
  private adSpend = 5000;
  private jobValue = 12000;
  private closeRate = 12;

  render(): string {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div class="space-y-8">
          <div class="reveal">
            <label class="label flex items-center justify-between">
              <span>Monthly Ad Spend</span>
              <span class="mono text-rise-orange font-bold text-fluid-base" data-calc-spend>\$${this.adSpend.toLocaleString()}</span>
            </label>
            <input type="range" min="1000" max="25000" step="500" value="${this.adSpend}" class="w-full mt-3 accent-rise-orange" data-calc-input="spend">
            <div class="flex justify-between text-xs text-rise-text-dim mt-1.5 mono">
              <span>$1,000</span><span>$25,000</span>
            </div>
          </div>

          <div class="reveal stagger-1">
            <label class="label flex items-center justify-between">
              <span>Average Job Value</span>
              <span class="mono text-rise-orange font-bold text-fluid-base" data-calc-value>\$${this.jobValue.toLocaleString()}</span>
            </label>
            <input type="range" min="2000" max="100000" step="1000" value="${this.jobValue}" class="w-full mt-3 accent-rise-orange" data-calc-input="value">
            <div class="flex justify-between text-xs text-rise-text-dim mt-1.5 mono">
              <span>$2,000</span><span>$100,000</span>
            </div>
          </div>

          <div class="reveal stagger-2">
            <label class="label flex items-center justify-between">
              <span>Lead-to-Job Close Rate</span>
              <span class="mono text-rise-orange font-bold text-fluid-base" data-calc-rate>${this.closeRate}%</span>
            </label>
            <input type="range" min="3" max="40" step="1" value="${this.closeRate}" class="w-full mt-3 accent-rise-orange" data-calc-input="rate">
            <div class="flex justify-between text-xs text-rise-text-dim mt-1.5 mono">
              <span>3%</span><span>40%</span>
            </div>
          </div>

          <div class="reveal stagger-3 p-5 rounded-2xl bg-rise-dark/60 border border-rise-border/50">
            <p class="text-sm text-rise-text-muted mb-3 flex items-center gap-2">
              <svg class="w-4 h-4 text-info" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              Industry benchmark: $28–$45 cost per qualified lead
            </p>
            <p class="text-sm text-rise-text-muted">
              Rise clients average <span class="text-white font-semibold">$31 per qualified lead</span> and
              <span class="text-white font-semibold">$340 per booked job</span> in the land clearing niche.
            </p>
          </div>
        </div>

        <div class="reveal stagger-2 lg:sticky lg:top-28 lg:self-start">
          <div class="rounded-2xl bg-rise-surface-elevated border border-rise-border p-6 sm:p-8 shadow-elevated">
            <p class="text-xs uppercase tracking-[0.2em] text-rise-text-muted font-bold mb-5">Projected 12-Month Outcome</p>

            <div class="grid grid-cols-2 gap-4 mb-6">
              <div class="rounded-xl bg-rise-dark/70 border border-rise-border/50 p-4">
                <p class="text-[11px] uppercase tracking-wider text-rise-text-muted font-semibold mb-1.5">Revenue</p>
                <p class="font-display font-bold text-fluid-xl text-white mono" data-calc-revenue>\$0</p>
              </div>
              <div class="rounded-xl bg-rise-dark/70 border border-rise-border/50 p-4">
                <p class="text-[11px] uppercase tracking-wider text-rise-text-muted font-semibold mb-1.5">ROAS</p>
                <p class="font-display font-bold text-fluid-xl text-rise-orange mono" data-calc-roas>0x</p>
              </div>
              <div class="rounded-xl bg-rise-dark/70 border border-rise-border/50 p-4">
                <p class="text-[11px] uppercase tracking-wider text-rise-text-muted font-semibold mb-1.5">Jobs Booked</p>
                <p class="font-display font-bold text-fluid-xl text-success mono" data-calc-jobs>0</p>
              </div>
              <div class="rounded-xl bg-rise-dark/70 border border-rise-border/50 p-4">
                <p class="text-[11px] uppercase tracking-wider text-rise-text-muted font-semibold mb-1.5">Cost / Job</p>
                <p class="font-display font-bold text-fluid-xl text-white mono" data-calc-cpj>\$0</p>
              </div>
            </div>

            <div class="relative h-40 rounded-xl bg-rise-dark/70 border border-rise-border/50 p-3 mb-5">
              <canvas class="w-full h-full" data-calc-canvas></canvas>
            </div>

            <div class="flex items-center justify-between text-xs text-rise-text-dim mono mb-5">
              <span>Month 1</span>
              <span>Month 12</span>
            </div>

            <a href="/contact" class="btn-primary w-full" data-link>
              Get This Projection Verified
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
              </svg>
            </a>
            <p class="text-center text-xs text-rise-text-dim mt-3">
              Illustrative projection based on Rise client benchmarks.
            </p>
          </div>
        </div>
      </div>
    `;
  }

  mount(): void {
    const inputs = document.querySelectorAll<HTMLInputElement>('[data-calc-input]');
    const spendEl = document.querySelector('[data-calc-spend]');
    const valueEl = document.querySelector('[data-calc-value]');
    const rateEl = document.querySelector('[data-calc-rate]');
    const canvas = document.querySelector<HTMLCanvasElement>('[data-calc-canvas]');

    inputs.forEach((input) => {
      input.addEventListener('input', () => {
        const type = input.dataset.calcInput;
        if (type === 'spend') this.adSpend = Number(input.value);
        if (type === 'value') this.jobValue = Number(input.value);
        if (type === 'rate') this.closeRate = Number(input.value);
        this.update();
      });
    });

    this.update();
    if (canvas) {
      window.addEventListener('resize', () => this.drawChart(canvas));
      setTimeout(() => this.drawChart(canvas), 100);
    }
  }

  private getMetrics() {
    const costPerLead = 31;
    const leadsPerMonth = Math.round(this.adSpend / costPerLead);
    const jobsPerMonth = Math.max(1, Math.round((leadsPerMonth * this.closeRate) / 100));
    const revenuePerMonth = jobsPerMonth * this.jobValue;
    const annualRevenue = revenuePerMonth * 12;
    const annualSpend = this.adSpend * 12;
    const roas = annualSpend > 0 ? annualRevenue / annualSpend : 0;
    const costPerJob = jobsPerMonth > 0 ? this.adSpend / jobsPerMonth : this.adSpend;
    return { leadsPerMonth, jobsPerMonth, revenuePerMonth, annualRevenue, annualSpend, roas, costPerJob };
  }

  private update(): void {
    const m = this.getMetrics();
    const set = (sel: string, val: string) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = val;
    };

    set('[data-calc-spend]', `$${this.adSpend.toLocaleString()}`);
    set('[data-calc-value]', `$${this.jobValue.toLocaleString()}`);
    set('[data-calc-rate]', `${this.closeRate}%`);
    set('[data-calc-revenue]', `$${(m.annualRevenue / 1000000).toFixed(2)}M`);
    set('[data-calc-roas]', `${m.roas.toFixed(1)}x`);
    set('[data-calc-jobs]', String(m.jobsPerMonth * 12));
    set('[data-calc-cpj]', `$${Math.round(m.costPerJob).toLocaleString()}`);

    const canvas = document.querySelector<HTMLCanvasElement>('[data-calc-canvas]');
    if (canvas) this.drawChart(canvas);
  }

  private drawChart(canvas: HTMLCanvasElement): void {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0) return;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = rect.height;
    ctx.clearRect(0, 0, w, h);

    const m = this.getMetrics();
    const months = 12;
    const data: number[] = [];
    for (let i = 0; i < months; i++) {
      const ramp = 0.55 + (i / months) * 0.45;
      data.push(m.revenuePerMonth * ramp);
    }
    const max = Math.max(...data) * 1.15;

    // grid
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 4; i++) {
      const y = (h / 4) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // area fill
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(255,107,53,0.45)');
    grad.addColorStop(1, 'rgba(255,107,53,0.02)');

    ctx.beginPath();
    ctx.moveTo(0, h);
    data.forEach((v, i) => {
      const x = (w / (months - 1)) * i;
      const y = h - (v / max) * h;
      ctx.lineTo(x, y);
    });
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // line
    ctx.beginPath();
    data.forEach((v, i) => {
      const x = (w / (months - 1)) * i;
      const y = h - (v / max) * h;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = '#FF6B35';
    ctx.lineWidth = 2.5;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // last point glow
    const lx = w;
    const ly = h - (data[data.length - 1] / max) * h;
    ctx.beginPath();
    ctx.arc(lx - 2, ly, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#FF6B35';
    ctx.shadowColor = 'rgba(255,107,53,0.8)';
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}
