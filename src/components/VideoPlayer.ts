export interface VideoConfig {
  youtubeId?: string;
  selfHosted?: string;
  poster?: string;
  title?: string;
  accent?: 'orange' | 'green' | 'blue';
  inline?: boolean;
}

export class VideoPlayer {
  static render(config: VideoConfig, opts: { modal?: boolean; className?: string } = {}): string {
    const accent = config.accent ?? 'orange';
    const glowClass = accent === 'green' ? 'shadow-glow-green' : accent === 'blue' ? 'shadow-glow-blue' : 'shadow-glow-orange';
    const isModal = opts.modal ?? false;
    const isInline = opts.inline ?? false;

    if (config.selfHosted) {
      return `
        <div class="group relative rounded-2xl overflow-hidden bg-rise-surface-elevated border border-rise-surface ${glowClass} ${opts.className ?? ''}">
          <video
            class="w-full aspect-video object-cover"
            controls
            preload="none"
            playsinline
            poster="${config.poster ?? ''}"
            data-autoplay-video
            aria-label="${config.title ?? 'Client testimonial video'}"
            style="background: var(--rise-bg);"
          >
            <source src="${config.selfHosted}.webm" type="video/webm">
            <source src="${config.selfHosted}.mp4" type="video/mp4">
          </video>
          <div class="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl"></div>
        </div>
      `;
    }

    const ytId = config.youtubeId ?? '';
    const poster = config.poster ?? `https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg`;
    const actionAttr = isModal ? `data-open-video="${ytId}"` : isInline ? `data-play-inline="${ytId}"` : `data-open-video="${ytId}"`;

    return `
      <div class="group relative rounded-2xl overflow-hidden bg-rise-surface-elevated border border-rise-surface ${glowClass} ${opts.className ?? ''}">
        <div class="relative aspect-video">
          <img
            src="${poster}"
            alt="${config.title ?? 'Client testimonial thumbnail'}"
            class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-expo-out group-hover:scale-105 select-none"
            loading="lazy"
            data-youtube-poster="${ytId}"
          >
          <div class="absolute inset-0 bg-gradient-to-t from-rise-dark via-rise-dark/50 to-transparent"></div>
          ${isModal ? `
            <button
              class="absolute -top-6 left-0 w-12 h-12 rounded-full bg-rise-orange/20 text-rise-orange flex items-center justify-center text-sm font-semibold transition-colors hover:bg-rise-orange/30"
              data-close-video aria-label="Close video"
            >
              Close
            </button>
          ` : ''}
          <button
            class="absolute inset-0 flex items-center justify-center group"
            ${actionAttr}
            aria-label="Play video: ${config.title ?? 'Client testimonial'}"
          >
            <span class="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-rise-orange/30 flex items-center justify-center shadow-lg shadow-rise-orange/20 transition-all duration-500 ease-spring group-hover:scale-115 group-hover:shadow-[0_0_60px_rgba(255,107,53,0.5)]">
              <span class="absolute inset-0 rounded-full bg-rise-orange animate-ping opacity-20"></span>
              <svg class="w-8 h-8 sm:w-9 sm:h-9 text-white relative z-10 translate-x-0.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </span>
          </button>
          ${config.title ? `
            <div class="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
              <p class="font-semibold text-white text-fluid-sm">${config.title}</p>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  static mountVideoModal(): void {
    if (document.getElementById('video-modal')) return;

    const modal = document.createElement('div');
    modal.id = 'video-modal';
    modal.className = 'fixed inset-0 z-[100] hidden items-center justify-center p-4 bg-black/90 backdrop-blur-xl transition-opacity';
    modal.innerHTML = `
      <div class="relative w-full max-w-5xl rounded-2xl overflow-hidden border border-rise-border/50 bg-rise-surface/90">
        <button
          class="absolute -top-6 right-0 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 flex items-center justify-center text-white transition-colors text-lg font-bold" data-close-video aria-label="Close video"
        >
          ✕
        </button>
        <div class="relative aspect-[16/9] bg-rise-surface/80" data-video-frame></div>
      </div>
    `;
    document.body.appendChild(modal);

    const close = () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      const frame = modal.querySelector('[data-video-frame]');
      if (frame) {
        frame.innerHTML = '';
      }
    };

    modal.addEventListener('click', (e) => {
      if (e.target === modal || (e.target as HTMLElement).closest('[data-close-video]')) {
        close();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });

    document.addEventListener('click', (e) => {
      const trigger = (e.target as HTMLElement).closest('[data-open-video]');
      if (trigger) {
        const id = trigger.getAttribute('data-open-video')!;
        const frame = modal.querySelector('[data-video-frame]')!;
        frame.innerHTML = `
          <div class="aspect-[16/9]">
            <iframe
              class="w-full h-full rounded-xl"
              src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&showinfo=0"
              title="Client testimonial"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>
        `;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        // Force reflow to trigger playback
        void modal.offsetWidth;
      }
    });
  }

  static mountInlinePlayers(): void {
    document.querySelectorAll<HTMLElement>('[data-play-inline]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-play-inline')!;
        const wrapper = btn.closest('.group');
        if (!wrapper) return;
        const view = wrapper.querySelector('[data-youtube-poster]');
        if (view) {
          // Replace the poster img with the inline iframe
          view.outerHTML = `
            <iframe
              class="absolute inset-0 w-full h-full rounded-2xl"
              src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&showinfo=0"
              title="Client testimonial"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          `;
        }
      });
    });
  }

  static mountAutoplay(): void {
    const videos = document.querySelectorAll<HTMLVideoElement>('[data-autoplay-video]');
    if (!videos.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // fallback: try playing on user gesture
            const wrapper = video.closest('.group')?.querySelector('button');
            if (wrapper) {
              wrapper.addEventListener('click', () => video.play(), { once: true });
            }
          });
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.35 });

    videos.forEach(v => observer.observe(v));
  }
}