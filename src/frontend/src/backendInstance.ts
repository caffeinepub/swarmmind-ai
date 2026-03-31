import { createActorWithConfig } from "./config";

export interface AgentResponse {
  agentName: string;
  persona: string;
  reasoningSteps: string[];
  conclusion: string;
  confidence: bigint;
}

export interface QueryRecord {
  id: bigint;
  queryText: string;
  timestamp: bigint;
  agentResponses: AgentResponse[];
  synthesizedAnswer: string;
  confidence: bigint;
  topics: string[];
}

export interface ImageRecord {
  id: bigint;
  filename: string;
  analysisText: string;
  timestamp: bigint;
  tags: string[];
}

export interface UserProfile {
  totalQueries: bigint;
  totalImages: bigint;
  recentTopics: string[];
  lastActive: bigint;
}

export interface AnalyticsData {
  totalQueries: bigint;
  totalImages: bigint;
  topicFrequency: [string, bigint][];
  averageConfidence: bigint;
}

export interface SwarmBackend {
  storeQuery(
    queryText: string,
    agentResponses: AgentResponse[],
    synthesizedAnswer: string,
    confidence: bigint,
    topics: string[],
  ): Promise<bigint>;
  getQueries(offset: bigint, limit: bigint): Promise<QueryRecord[]>;
  getQueryById(id: bigint): Promise<{ __kind__: string; value?: QueryRecord }>;
  storeImageAnalysis(
    filename: string,
    analysisText: string,
    tags: string[],
  ): Promise<bigint>;
  getImages(offset: bigint, limit: bigint): Promise<ImageRecord[]>;
  getUserProfile(): Promise<UserProfile>;
  getAnalytics(): Promise<AnalyticsData>;
  callAI(prompt: string, apiKey: string): Promise<string>;
}

let _instance: SwarmBackend | null = null;
let _promise: Promise<SwarmBackend> | null = null;

export async function getBackend(): Promise<SwarmBackend> {
  if (_instance) return _instance;
  if (_promise) return _promise;
  _promise = createActorWithConfig().then((actor) => {
    _instance = actor as unknown as SwarmBackend;
    return _instance;
  });
  return _promise;
}
