
export interface SystemStatus {
  cpuUsage: number;
  memoryUsage: number;
  storage: string;
  temperature: number;
  connection: string;
}

export interface TranscriptionEntry {
  text: string;
  type: 'user' | 'nova';
  timestamp: number;
}
