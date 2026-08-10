export interface SimulatedLatencyOptions {
  minMs?: number;
  maxMs?: number;
}

export async function simulateLatency(options: SimulatedLatencyOptions = {}): Promise<void> {
  const minMs = options.minMs ?? 300;
  const maxMs = options.maxMs ?? 600;
  const duration = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
  await new Promise((resolve) => setTimeout(resolve, duration));
}

export class MockServiceError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'MockServiceError';
  }
}
