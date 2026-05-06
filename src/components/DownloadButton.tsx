'use client';

import React from 'react';
import html2canvas from 'html2canvas';

interface DownloadButtonProps {
  targetRef: React.RefObject<HTMLElement | null>;
  filename?: string;
}

export default function DownloadButton({ targetRef, filename = 'astrology-chart' }: DownloadButtonProps) {
  const handleDownload = async () => {
    if (!targetRef.current) return;
    try {
      const canvas = await html2canvas(targetRef.current, {
        backgroundColor: null,
        scale: 2,
      });
      const link = document.createElement('a');
      link.download = `${filename}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (error) {
      console.error('Failed to download chart:', error);
      alert('Failed to download chart. Please try again.');
    }
  };

  return (
    <button
      onClick={handleDownload}
      className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors shadow-sm"
    >
      Download PNG
    </button>
  );
}
