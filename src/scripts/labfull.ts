// Labs on phones (owner, 4 Dec 2026: "interactives are bad at mobile size; show only a preview, and make them interactive
// full size when touched"). On a narrow screen a lab shows its first screen as a picture; a tap opens the real lab over the
// whole screen, with a Close button (the phone's Back button closes it too). Wide screens keep the lab inline.
export const narrow = () => matchMedia('(max-width: 760px)').matches;
let open: HTMLElement | null = null;
export function openLab(src: string, title: string) {
  if (open) return;
  const box = document.createElement('div');
  box.className = 'lab-full'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', title);
  box.innerHTML = '<div class="lab-full-bar"><b></b><button type="button" class="lab-full-x">Close ✕</button></div>';
  box.querySelector('b')!.textContent = title;
  const f = document.createElement('iframe'); f.src = src; f.title = title; f.loading = 'eager';
  box.append(f); document.body.append(box); open = box;
  document.documentElement.classList.add('lab-full-open');
  history.pushState({ labFull: 1 }, '', '#play');
  const close = (fromPop = false) => {
    if (!open) return; open.remove(); open = null; document.documentElement.classList.remove('lab-full-open');
    removeEventListener('popstate', onPop); if (!fromPop && location.hash === '#play') history.back();
  };
  const onPop = () => close(true);
  addEventListener('popstate', onPop);
  box.querySelector('.lab-full-x')!.addEventListener('click', () => close());
  (box.querySelector('.lab-full-x') as HTMLButtonElement).focus();
  (window as any).posthog?.capture?.('lab_fullscreen', { src });
}
