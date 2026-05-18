'use client';

import React, { useState } from 'react';
import html2canvas from 'html2canvas';

interface DownloadButtonProps {
  targetRef: React.RefObject<HTMLElement | null>;
  filename?: string;
}

type DownloadFormat = 'png' | 'jpg' | 'pdf';

export default function DownloadButton({
  targetRef,
  filename = 'astrology-chart',
}: DownloadButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const getCanvas = async () => {
    if (!targetRef.current) {
      throw new Error('Nothing to download');
    }

    return html2canvas(targetRef.current, {
      backgroundColor: '#ffffff',
      scale: 2,
    });
  };

  const triggerImageDownload = (format: 'png' | 'jpg', dataUrl: string) => {
    const link = document.createElement('a');
    link.download = `${filename}.${format}`;
    link.href = dataUrl;
    link.click();
  };

  const handleDownload = async (format: DownloadFormat) => {
    setIsDownloading(true);

    try {
      const canvas = await getCanvas();

      if (format === 'pdf') {
        const { jsPDF } = await import('jspdf');
        const imageData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
          orientation: canvas.width >= canvas.height ? 'landscape' : 'portrait',
          unit: 'px',
          format: [canvas.width, canvas.height],
        });

        pdf.addImage(imageData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save(`${filename}.pdf`);
      } else if (format === 'jpg') {
        triggerImageDownload('jpg', canvas.toDataURL('image/jpeg', 0.95));
      } else {
        triggerImageDownload('png', canvas.toDataURL('image/png'));
      }

      setIsOpen(false);
    } catch (error) {
      console.error('Failed to download chart:', error);
      alert('Failed to download chart. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors shadow-sm disabled:opacity-70"
        disabled={isDownloading}
      >
        {isDownloading ? 'Preparing...' : 'Download'}
      </button>

      {isOpen && (
        <div className="absolute right-0 bottom-full mb-3 w-56 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-xl p-2 z-20">
          <p className="px-3 py-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
            Download charts + notes as
          </p>
          {([
            { id: 'pdf', label: 'PDF' },
            { id: 'jpg', label: 'JPG' },
            { id: 'png', label: 'PNG' },
          ] as const).map((option) => (
            <button
              key={option.id}
              onClick={() => handleDownload(option.id)}
              className="w-full text-left px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
