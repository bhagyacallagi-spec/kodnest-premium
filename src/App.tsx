import { useState } from 'react';
import {
  TopBar,
  ContextHeader,
  PrimaryWorkspace,
  SecondaryPanel,
  ProofFooter,
} from './components/layout';
import { Card, Button, Input } from './components/ui';
import type { ProofItem } from './components/layout';

function App() {
  const [proofItems, setProofItems] = useState<ProofItem[]>([
    { id: '1', label: 'UI Built', checked: false },
    { id: '2', label: 'Logic Working', checked: false },
    { id: '3', label: 'Test Passed', checked: false },
    { id: '4', label: 'Deployed', checked: false },
  ]);

  const handleCheckChange = (id: string, checked: boolean) => {
    setProofItems((items) =>
      items.map((item) => (item.id === id ? { ...item, checked } : item))
    );
  };

  const handleProofInputChange = (id: string, value: string) => {
    setProofItems((items) =>
      items.map((item) => (item.id === id ? { ...item, proofInput: value } : item))
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Top Bar */}
      <TopBar
        projectName="KodNest Premium"
        currentStep={1}
        totalSteps={5}
        status="in-progress"
      />

      {/* Context Header */}
      <ContextHeader
        headline="Design System Foundation"
        subtext="Establish the core visual language and component architecture for the KodNest Premium Build System."
      />

      {/* Main Content Area */}
      <div style={{ display: 'flex', flex: 1 }}>
        {/* Primary Workspace */}
        <PrimaryWorkspace>
          <Card style={{ marginBottom: 'var(--space-3)' }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: 'var(--space-3)' }}>
              Component Showcase
            </h3>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-3)' }}>
              This workspace demonstrates the design system components in action. 
              All elements follow the established visual hierarchy and spacing system.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
              <Button variant="primary">Primary Action</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
          </Card>

          <Card>
            <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: 'var(--space-3)' }}>
              Form Elements
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              <Input
                label="Project Name"
                placeholder="Enter project name"
                helperText="This will be displayed in the top bar"
              />
              <Input
                label="Description"
                placeholder="Brief description"
              />
            </div>
          </Card>
        </PrimaryWorkspace>

        {/* Secondary Panel */}
        <SecondaryPanel
          stepExplanation="Follow the steps to build your application using the KodNest Premium design system. Each step includes a copyable prompt for use with AI tools."
          promptText={`Create a React component following these specifications:
- Use the KodNest Premium design tokens
- Apply consistent spacing (8px, 16px, 24px, 40px, 64px)
- Use the color system: #F7F6F3 background, #111111 text, #8B0000 accent
- Typography: Playfair Display for headings, Inter for body text
- No gradients, no shadows, clean borders only`}
          onCopy={() => console.log('Copied')}
          onBuildInLovable={() => console.log('Build in Lovable')}
          onItWorked={() => console.log('It Worked')}
          onError={() => console.log('Error')}
          onAddScreenshot={() => console.log('Add Screenshot')}
        />
      </div>

      {/* Proof Footer */}
      <ProofFooter
        items={proofItems}
        onCheckChange={handleCheckChange}
        onProofInputChange={handleProofInputChange}
      />
    </div>
  );
}

export default App;
