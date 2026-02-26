import React from 'react';
import {
  TopBar,
  ContextHeader,
  Workspace,
  SidePanel,
  ProofFooter,
  Card,
  Button,
  Input,
  PromptBox,
} from './components';
import './design-system/index.css';

function App() {
  return (
    <div className="app">
      <TopBar step={1} totalSteps={4} status="in-progress" />

      <ContextHeader
        title="Design System Foundation"
        subtext="This layout demonstrates the global structure. Product features will be added later."
      />

      <div className="main-content">
        <Workspace>
          <Card>
            <h3>Primary Workspace</h3>
            <p>
              Clean cards with predictable components. Subtle borders, no crowding.
              Content goes here.
            </p>
          </Card>
          <Card>
            <Input label="Example input" placeholder="Enter value..." />
          </Card>
        </Workspace>

        <SidePanel title="Step 1">
          <p>
            Brief explanation of what this step accomplishes and why it matters.
            No hype language.
          </p>
          <PromptBox content="Example: Configure your notification preferences" />
          <div className="btn-group">
            <Button>Primary Action</Button>
            <Button variant="secondary">Secondary</Button>
          </div>
        </SidePanel>
      </div>

      <ProofFooter />
    </div>
  );
}

export default App;
