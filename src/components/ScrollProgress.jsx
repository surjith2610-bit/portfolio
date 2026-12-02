import { useEffect, useState } from 'react';

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
      setProgress(ratio);
      setVisible(scrollTop > 120);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const percentage = String(Math.round(progress * 100)).padStart(2, '0');

  return (
    <>
      <div
        className={`scroll-progress-track ${visible ? 'is-visible' : ''}`}
        aria-hidden="true"
      >
        <div
          className="scroll-progress-fill"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
      <div
        className={`scroll-percent-pill ${visible ? 'is-visible' : ''}`}
        aria-hidden="true"
      >
        {percentage}%
      </div>
    </>
  );
}
