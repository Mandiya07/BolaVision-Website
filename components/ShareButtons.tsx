import React, { useState } from 'react';
import { FacebookIcon } from './icons/FacebookIcon';
import { TwitterIcon } from './icons/TwitterIcon';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { CopyIcon } from './icons/CopyIcon';
import { CheckIcon } from './icons/CheckIcon';

interface ShareButtonsProps {
  shareUrl: string;
  title: string;
}

const ShareButtons: React.FC<ShareButtonsProps> = ({ shareUrl, title }) => {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(title);

  const socialLinks = [
    { name: 'Facebook', icon: <FacebookIcon className="w-5 h-5" />, url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { name: 'Twitter', icon: <TwitterIcon className="w-5 h-5" />, url: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}` },
    { name: 'WhatsApp', icon: <WhatsAppIcon className="w-5 h-5" />, url: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}` },
  ];

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }, (err) => {
      console.error('Failed to copy text: ', err);
    });
  };

  return (
    <div className="flex items-center space-x-2">
        <span className="text-sm font-semibold text-gray-400 mr-2">Share:</span>
        {socialLinks.map(social => (
            <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${social.name}`}
            className="bg-bolavision-grey p-2 rounded-full hover:bg-gray-700 transition-colors"
            >
            {social.icon}
            </a>
        ))}
        <button
            onClick={handleCopy}
            className={`flex items-center space-x-2 text-sm font-semibold py-2 px-3 rounded-full transition-colors ${copied ? 'bg-bolavision-green text-white' : 'bg-bolavision-grey hover:bg-gray-700'}`}
        >
            {copied ? <CheckIcon className="w-5 h-5" /> : <CopyIcon className="w-5 h-5" />}
            <span>{copied ? 'Copied!' : 'Copy Link'}</span>
        </button>
    </div>
  );
};

export default ShareButtons;
