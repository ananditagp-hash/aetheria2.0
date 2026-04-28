/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AppProvider, useAppContext } from './context';
import { WelcomeJourney } from './components/WelcomeJourney';
import { Dashboard } from './components/Dashboard';

function AppContent() {
  const { isOnboarded } = useAppContext();

  return (
    <>
      {!isOnboarded ? <WelcomeJourney /> : <Dashboard />}
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
