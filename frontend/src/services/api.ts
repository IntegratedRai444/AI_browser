export interface ChatRequest {
  query: string;
  model?: string;
  tools?: string[];
  format?: string;
  headless?: boolean;
  enable_streaming?: boolean;
}

export interface ChatResponse {
  answer: string;
  sources?: Array<{
    title: string;
    url: string;
    snippet: string;
  }>;
  actions?: Array<{
    step: string;
    status: 'completed' | 'in-progress' | 'pending';
  }>;
  format?: string;
  content_type?: string;
  extension?: string;
}

export interface JobStatus {
  id: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress?: number;
  result?: ChatResponse;
  error?: string;
}

class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string = '') {
    this.baseUrl = baseUrl;
  }

  async ask(request: ChatRequest): Promise<JobStatus> {
    const response = await fetch(`${this.baseUrl}/job`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        prompt: request.query,
        format: request.format || 'txt',
        headless: request.headless ?? true,
        enable_streaming: request.enable_streaming ?? false,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  async getJobStatus(jobId: string): Promise<JobStatus> {
    const response = await fetch(`${this.baseUrl}/job/${jobId}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  }

  async downloadResult(jobId: string): Promise<Blob> {
    const response = await fetch(`${this.baseUrl}/job/${jobId}/download`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.blob();
  }

  async getProxyStats(): Promise<unknown> {
    const response = await fetch(`${this.baseUrl}/proxy/stats`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return response.json();
  }
}

export const apiService = new ApiService('http://localhost:8000');
