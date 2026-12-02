export type ScenarioId = 'faucet' | 'heater' | 'emergency';

export type Urgency = 'routine' | 'soon' | 'urgent' | 'emergency';

export type StageId = 'report' | 'extract' | 'urgency' | 'history' | 'action' | 'order';

export type Option = {
  id: string;
  label: string;
  urgency: Urgency;
  because: string;
};

export type Question = {
  id: string;
  prompt: string;
  options: readonly Option[];
};

export type WorkOrder = {
  trade: string;
  location: string;
  summary: string;
  guidance: string;
};

export type Scenario = {
  id: ScenarioId;
  label: string;
  report: string;
  extracted: readonly { label: string; value: string }[];
  preliminary: Urgency;
  preliminaryBecause: string;
  first: Question;
  followUps: Readonly<Record<string, Question>>;
  history: readonly { when: string; note: string }[];
  outcomes: Readonly<
    Record<
      string,
      {
        action: string;
        rationale: string;
        order: WorkOrder;
      }
    >
  >;
};

export const stages: readonly { id: StageId; label: string }[] = [
  { id: 'report', label: 'Resident report' },
  { id: 'extract', label: 'Extract and ask' },
  { id: 'urgency', label: 'Classify urgency' },
  { id: 'history', label: 'Property history' },
  { id: 'action', label: 'Next action' },
  { id: 'order', label: 'Work order' },
];

export const urgencyLabel: Record<Urgency, string> = {
  routine: 'Routine',
  soon: 'Soon',
  urgent: 'Urgent',
  emergency: 'Emergency',
};

const faucet: Scenario = {
  id: 'faucet',
  label: 'Routine faucet leak',
  report:
    'The bathroom faucet has been dripping since yesterday. It is a slow drip into the basin, not a stream.',
  extracted: [
    { label: 'Issue', value: 'Slow faucet drip' },
    { label: 'Location', value: 'Bathroom' },
    { label: 'Spread', value: 'Not described' },
  ],
  preliminary: 'routine',
  preliminaryBecause: 'The report describes a contained drip, so the first classification is routine.',
  first: {
    id: 'q1',
    prompt: 'Is the water staying in the basin, or is it reaching the floor?',
    options: [
      {
        id: 'basin',
        label: 'It stays in the basin.',
        urgency: 'routine',
        because: 'The drip is still contained in the fixture.',
      },
      {
        id: 'floor',
        label: 'It is pooling on the floor.',
        urgency: 'soon',
        because: 'Water is leaving the fixture, so this should not wait in the routine queue.',
      },
    ],
  },
  followUps: {
    basin: {
      id: 'q2',
      prompt: 'Can you stop the drip with the faucet handle?',
      options: [
        {
          id: 'handle-yes',
          label: 'Yes. The handle stops it.',
          urgency: 'routine',
          because: 'The resident can control the drip.',
        },
        {
          id: 'handle-no',
          label: 'No. The handle does not stop it.',
          urgency: 'soon',
          because: 'The drip cannot be isolated at the handle.',
        },
      ],
    },
    floor: {
      id: 'q2',
      prompt: 'Does the shutoff under the sink stop the water?',
      options: [
        {
          id: 'shutoff-yes',
          label: 'Yes. The shutoff stops it.',
          urgency: 'soon',
          because: 'The leak can be isolated, but water has already reached the floor.',
        },
        {
          id: 'shutoff-no',
          label: 'No, or I cannot find it.',
          urgency: 'urgent',
          because: 'Water is reaching the floor and cannot be shut off locally.',
        },
      ],
    },
  },
  history: [
    { when: '14 months ago', note: 'Bathroom faucet cartridge replaced.' },
    { when: 'Open items', note: 'No open plumbing-leak requests.' },
  ],
  outcomes: {
    'handle-yes': {
      action: 'Schedule a standard plumbing visit.',
      rationale: 'The drip stays in the basin and the resident can stop it. A routine visit is enough.',
      order: {
        trade: 'Plumbing',
        location: 'Bathroom faucet',
        summary: 'Repair a contained, slow faucet drip.',
        guidance: 'The fixture can stay in use. No shutoff is required before the visit.',
      },
    },
    'handle-no': {
      action: 'Schedule plumbing within two business days.',
      rationale: 'The handle does not stop the drip, so it should leave the routine queue.',
      order: {
        trade: 'Plumbing',
        location: 'Bathroom faucet',
        summary: 'Repair a faucet drip that the handle does not stop.',
        guidance: 'Place a towel in the basin until the visit.',
      },
    },
    'shutoff-yes': {
      action: 'Schedule plumbing within two business days.',
      rationale: 'Water reached the floor, but the under-sink shutoff stops it.',
      order: {
        trade: 'Plumbing',
        location: 'Bathroom faucet',
        summary: 'Repair a faucet leak that pooled on the floor.',
        guidance: 'Keep the under-sink shutoff closed until the visit.',
      },
    },
    'shutoff-no': {
      action: 'Send a plumber the same day.',
      rationale: 'Water is reaching the floor and the local shutoff does not stop it.',
      order: {
        trade: 'Plumbing',
        location: 'Bathroom faucet',
        summary: 'Stop and repair an unisolated faucet leak.',
        guidance: 'Limit use of that sink and meet the plumber at the unit.',
      },
    },
  },
};

const heater: Scenario = {
  id: 'heater',
  label: 'Heater malfunction',
  report:
    'The heater is short-cycling. It runs for a few minutes, shuts off, and the apartment never gets warm.',
  extracted: [
    { label: 'System', value: 'Heater' },
    { label: 'Symptom', value: 'Short-cycling' },
    { label: 'Effect', value: 'Apartment does not get warm' },
  ],
  preliminary: 'soon',
  preliminaryBecause: 'Loss of heat is time-sensitive, but the report does not describe a safety sign.',
  first: {
    id: 'q1',
    prompt: 'Is there a burning smell or a loud bang from the heater?',
    options: [
      {
        id: 'quiet',
        label: 'No smell or banging.',
        urgency: 'soon',
        because: 'This reads as a comfort failure, not a safety shutdown.',
      },
      {
        id: 'safety',
        label: 'Yes. There is a smell or a bang.',
        urgency: 'urgent',
        because: 'A smell or bang means the unit should stay off until it is checked.',
      },
    ],
  },
  followUps: {
    quiet: {
      id: 'q2',
      prompt: 'Is the problem only in your apartment?',
      options: [
        {
          id: 'unit-only',
          label: 'Only this apartment.',
          urgency: 'soon',
          because: 'A single apartment points to a unit-level fault.',
        },
        {
          id: 'building',
          label: 'The hallway and other homes are cold too.',
          urgency: 'urgent',
          because: 'More than one home is affected, so this is no longer a single-unit visit.',
        },
      ],
    },
    safety: {
      id: 'q2',
      prompt: 'Have you turned the heater off?',
      options: [
        {
          id: 'off',
          label: 'Yes. It is off.',
          urgency: 'urgent',
          because: 'The unit is isolated, and it still needs a same-day check.',
        },
        {
          id: 'still-on',
          label: 'Not yet.',
          urgency: 'urgent',
          because: 'The unit is still running after a smell or bang.',
        },
      ],
    },
  },
  history: [
    { when: 'Last winter', note: 'Heater inspected. No parts were replaced.' },
    { when: 'January', note: 'Short-cycling cleared after a filter change.' },
  ],
  outcomes: {
    'unit-only': {
      action: 'Schedule a unit heating visit within two business days.',
      rationale: 'One apartment is short-cycling, with no safety sign, and a filter change fixed this once before.',
      order: {
        trade: 'Heating',
        location: 'Apartment heater',
        summary: 'Diagnose short-cycling in a single apartment.',
        guidance: 'The heater can stay available. Note the January filter change on the visit.',
      },
    },
    building: {
      action: 'Escalate to a same-day building heating check.',
      rationale: 'Heat loss beyond one apartment needs building-level coordination, not only a unit ticket.',
      order: {
        trade: 'Heating',
        location: 'Building heat, reported from this apartment',
        summary: 'Check short-cycling reported alongside cold common areas.',
        guidance: 'Confirm whether neighboring homes are also without heat.',
      },
    },
    off: {
      action: 'Send a heating technician the same day. Keep the unit off.',
      rationale: 'A smell or bang is a stop-use condition even after the resident switches the unit off.',
      order: {
        trade: 'Heating',
        location: 'Apartment heater',
        summary: 'Inspect a heater that smelled or banged, now switched off.',
        guidance: 'Leave the heater off until the technician finishes.',
      },
    },
    'still-on': {
      action: 'Call the resident and send a heating technician the same day.',
      rationale: 'The reported smell or bang is still paired with a running unit.',
      order: {
        trade: 'Heating',
        location: 'Apartment heater',
        summary: 'Inspect a heater that smelled or banged and may still be running.',
        guidance: 'Ask the resident to switch the unit off and keep it off.',
      },
    },
  },
};

const emergency: Scenario = {
  id: 'emergency',
  label: 'Emergency water leak',
  report: 'Water is pouring from the ceiling in the living room and spreading into the hallway.',
  extracted: [
    { label: 'Issue', value: 'Active water from the ceiling' },
    { label: 'Location', value: 'Living room' },
    { label: 'Spread', value: 'Into the hallway' },
  ],
  preliminary: 'emergency',
  preliminaryBecause: 'Uncontrolled water leaving the room is an emergency before any follow-up.',
  first: {
    id: 'q1',
    prompt: 'Can you stop the flow?',
    options: [
      {
        id: 'stopped',
        label: 'I shut the water off.',
        urgency: 'urgent',
        because: 'The flow is no longer active, so this drops from emergency to urgent.',
      },
      {
        id: 'pouring',
        label: 'It is still pouring.',
        urgency: 'emergency',
        because: 'Water is still uncontrolled and already in the hallway.',
      },
    ],
  },
  followUps: {
    stopped: {
      id: 'q2',
      prompt: 'Is water reaching outlets, a panel, or another apartment?',
      options: [
        {
          id: 'dry-electric',
          label: 'No.',
          urgency: 'urgent',
          because: 'The flow is stopped and it is not reaching electrical equipment or a neighbor.',
        },
        {
          id: 'wet-electric',
          label: 'Yes.',
          urgency: 'emergency',
          because: 'Even with the flow stopped, water at electrical equipment or another home stays an emergency.',
        },
      ],
    },
    pouring: {
      id: 'q2',
      prompt: 'Can anyone reach the building shutoff?',
      options: [
        {
          id: 'shutoff-now',
          label: 'Someone is closing it now.',
          urgency: 'emergency',
          because: 'The leak is still active until the shutoff is confirmed.',
        },
        {
          id: 'no-shutoff',
          label: 'No one can reach it.',
          urgency: 'emergency',
          because: 'There is no available shutoff for an active ceiling leak.',
        },
      ],
    },
  },
  history: [
    {
      when: 'March',
      note: 'Living-room ceiling stain painted after a slow leak from the unit above. That visit found no active leak.',
    },
  ],
  outcomes: {
    'dry-electric': {
      action: 'Send same-day mitigation and dry-out.',
      rationale: 'The resident stopped the water, and it is not at electrical equipment. The March ceiling leak is relevant, but the active flow has stopped.',
      order: {
        trade: 'Water mitigation',
        location: 'Living-room ceiling and hallway',
        summary: 'Dry out a ceiling leak after the resident shut the water off.',
        guidance: 'Keep the shutoff closed. Avoid the stained ceiling until it is inspected.',
      },
    },
    'wet-electric': {
      action: 'Dispatch emergency mitigation and keep people clear of the wet area.',
      rationale: 'Stopped flow does not offset water at outlets, a panel, or a neighboring home.',
      order: {
        trade: 'Emergency water mitigation',
        location: 'Living room, hallway, and the reported electrical or neighboring area',
        summary: 'Respond to ceiling water that has reached electrical equipment or another apartment.',
        guidance: 'Stay out of the wet area. Do not use affected switches or outlets.',
      },
    },
    'shutoff-now': {
      action: 'Dispatch emergency mitigation now and confirm the shutoff.',
      rationale: 'Water is still pouring into the hallway. A shutoff that is only in progress does not clear the emergency.',
      order: {
        trade: 'Emergency water mitigation',
        location: 'Living-room ceiling and hallway',
        summary: 'Stop an active ceiling leak and protect the hallway.',
        guidance: 'Leave the affected rooms. Confirm when the building shutoff is fully closed.',
      },
    },
    'no-shutoff': {
      action: 'Dispatch emergency mitigation and a building shutoff.',
      rationale: 'The ceiling leak is active, spreading, and no shutoff is available.',
      order: {
        trade: 'Emergency water mitigation',
        location: 'Living-room ceiling, hallway, and building shutoff',
        summary: 'Stop an active ceiling leak with no reachable shutoff.',
        guidance: 'Leave the affected rooms until mitigation arrives.',
      },
    },
  },
};

export const scenarios: readonly Scenario[] = [faucet, heater, emergency];

export function getScenario(id: ScenarioId): Scenario {
  const scenario = scenarios.find((item) => item.id === id);
  if (!scenario) {
    return faucet;
  }
  return scenario;
}
