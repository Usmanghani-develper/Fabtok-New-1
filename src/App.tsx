/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AppExperienceSection } from './components/AppExperienceSection';
import { CompatibilitySection } from './components/CompatibilitySection';
import { DownloadBanner } from './components/DownloadBanner';
import { FAQSection } from './components/FAQSection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InfoModal } from './components/InfoModal';
import { LocationsSection } from './components/LocationsSection';
import { Navbar } from './components/Navbar';
import { TrustStrip } from './components/TrustStrip';
import type { InfoModalType, VpnLocationItem } from './data/fabtokData';

export default function App() {
  const [selectedLocationId, setSelectedLocationId] = useState<VpnLocationItem['id']>('usa');
  const [isConnected, setIsConnected] = useState<boolean>(true);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(4815); // 01:20:15 illustrative default
  const [activeModal, setActiveModal] = useState<InfoModalType>(null);

  const handleToggleConnect = () => {
    setIsConnected((prev) => {
      const next = !prev;
      setElapsedSeconds(next ? 4815 : 0);
      return next;
    });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#08090D] text-white">
      <Navbar />

      <main>
        <HeroSection
          selectedLocationId={selectedLocationId}
          onSelectLocation={setSelectedLocationId}
          isConnected={isConnected}
          onToggleConnect={handleToggleConnect}
          elapsedSeconds={elapsedSeconds}
        />

        <TrustStrip />

        <FeaturesSection />

        <AppExperienceSection
          selectedLocationId={selectedLocationId}
          onSelectLocation={setSelectedLocationId}
          isConnected={isConnected}
          onToggleConnect={handleToggleConnect}
          elapsedSeconds={elapsedSeconds}
        />

        <LocationsSection
          selectedLocationId={selectedLocationId}
          onSelectLocation={setSelectedLocationId}
        />

        <CompatibilitySection onOpenInstallGuide={() => setActiveModal('install-guide')} />

        <DownloadBanner selectedLocationId={selectedLocationId} />

        <FAQSection onOpenSupport={() => setActiveModal('support')} />
      </main>

      <Footer onOpenModal={(type) => setActiveModal(type)} />

      <InfoModal modalType={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
}
