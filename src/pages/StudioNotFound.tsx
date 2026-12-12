import React from 'react';
import { ArrowLeft } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import StudioNav from '../components/StudioNav';
import StudioFooter from '../components/StudioFooter';

const StudioNotFound: React.FC = () => (
  <div className="min-h-screen bg-plaster text-ink-primary flex flex-col">
    <StudioNav />
    <main id="studio-main" tabIndex={-1} className="flex-1 max-w-[82rem] w-full mx-auto px-4 sm:px-6 lg:px-10 pt-36 pb-24 space-y-5 outline-none">
      <div className="font-mono text-xs text-klein">HTTP 404</div>
      <h1 className="studio-display text-ink-primary">Route not found.</h1>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-5 h-11 rounded-full bg-klein text-klein-ink font-mono text-xs font-medium"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        <span>Return to Studio</span>
      </Link>
    </main>
    <StudioFooter />
  </div>
);

export default StudioNotFound;
