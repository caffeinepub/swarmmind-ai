export interface AgentResult {
  agentName: string;
  persona: string;
  color: string;
  glowColor: string;
  reasoningSteps: string[];
  conclusion: string;
  confidence: number;
}

function extractKeywords(query: string): string[] {
  const lower = query.toLowerCase();
  const words = lower.match(/\b[a-z]{4,}\b/g) || [];
  const stopWords = new Set([
    "what",
    "when",
    "where",
    "which",
    "that",
    "this",
    "with",
    "from",
    "have",
    "been",
    "will",
    "would",
    "could",
    "should",
    "about",
    "does",
    "into",
  ]);
  return words.filter((w) => !stopWords.has(w)).slice(0, 8);
}

function isQuestion(query: string) {
  return (
    /\?/.test(query) ||
    /^(what|how|why|when|where|who|is|are|can|does)/i.test(query)
  );
}
function isTechnical(query: string) {
  return /\b(code|algorithm|system|data|compute|function|variable|machine|neural|model|software|hardware|api|database)\b/i.test(
    query,
  );
}
function isPhilosophical(query: string) {
  return /\b(meaning|truth|reality|consciousness|existence|moral|ethical|purpose|nature|universe|mind|soul)\b/i.test(
    query,
  );
}

export function simulateAgents(query: string): AgentResult[] {
  const keywords = extractKeywords(query);
  const kw = keywords.slice(0, 3).join(", ") || "this topic";
  const isTech = isTechnical(query);
  const isPhil = isPhilosophical(query);
  const isQ = isQuestion(query);

  const scientific: AgentResult = {
    agentName: "Scientific",
    persona: "Empirical Researcher",
    color: "#28C7FF",
    glowColor: "rgba(40,199,255,0.2)",
    reasoningSteps: [
      `Identifying observable phenomena related to ${kw}. Establishing measurable variables and control conditions.`,
      isTech
        ? `Reviewing existing computational models and benchmark results in the literature for ${kw}.`
        : `Surveying peer-reviewed evidence: meta-analyses suggest a 68-92% consensus supporting the primary hypothesis about ${kw}.`,
      "Applying the scientific method: forming hypothesis H₀ (null) and H₁ (alternative). Estimating effect sizes and statistical power (β ≥ 0.80).",
      `Evaluating potential confounding variables: sample bias, measurement error, external validity threats for ${kw}.`,
      "Conclusion supported by empirical evidence with p < 0.05 threshold. Recommending replication studies to confirm findings.",
    ],
    conclusion: isQ
      ? `Based on available empirical evidence, the answer to this question about ${kw} is supported by mechanistic data with moderate-to-high confidence. Controlled experiments consistently demonstrate the core relationship.`
      : `The scientific evidence regarding ${kw} points to a well-supported mechanism. Reproducible experiments validate the core phenomenon with measurable effect sizes.`,
    confidence: 82,
  };

  const logical: AgentResult = {
    agentName: "Logical",
    persona: "Formal Reasoner",
    color: "#8A5CFF",
    glowColor: "rgba(138,92,255,0.2)",
    reasoningSteps: [
      `Formalizing the proposition: Let P = "${query.slice(0, 60)}...". Identifying premises and conclusion structure.`,
      `Applying deductive reasoning: If premise A (domain knowledge about ${kw}) AND premise B (logical constraints) → conclusion C follows necessarily.`,
      "Checking for logical fallacies: No ad hominem, straw man, or false dichotomy detected in the argument structure.",
      "Evaluating argument validity via syllogism: Major premise established. Minor premise confirmed. Modus ponens applicable.",
    ],
    conclusion: `By formal deductive analysis, the logical structure of the problem regarding ${kw} is internally consistent. The conclusion follows necessarily from the premises with no logical gaps detected.`,
    confidence: 88,
  };

  const creative: AgentResult = {
    agentName: "Creative",
    persona: "Lateral Thinker",
    color: "#FF9A3D",
    glowColor: "rgba(255,154,61,0.2)",
    reasoningSteps: [
      `Reframing the problem: What if ${kw} is approached from the opposite direction? Inverting assumptions reveals hidden structure.`,
      `Drawing cross-domain analogy: This is structurally similar to ${isPhil ? "Plato's cave allegory" : isTech ? "a neural network's backpropagation" : "biomimicry in engineering"} — where the solution emerges from constraint relaxation.`,
      "Generating divergent hypotheses: (1) First-principles reconstruction, (2) Biomimetic approach, (3) Systemic inversion. Selecting most generative path.",
    ],
    conclusion: `A novel framing of ${kw} emerges: by treating constraints as features rather than limitations, an elegant solution space opens up. The creative synthesis connects disparate domains into a unified insight.`,
    confidence: 71,
  };

  const critical: AgentResult = {
    agentName: "Critical",
    persona: "Devil's Advocate",
    color: "#FF4D5A",
    glowColor: "rgba(255,77,90,0.2)",
    reasoningSteps: [
      `Identifying hidden assumptions in the query about ${kw}: Assumption 1 — the framing is neutral (questionable). Assumption 2 — current knowledge is complete (false).`,
      `Cataloguing counterarguments: (a) Selection bias in evidence, (b) Availability heuristic distorting perception, (c) Survivorship bias in observed examples of ${kw}.`,
      "Testing edge cases: What breaks the proposed solution? Under what conditions does the primary explanation fail? Identifying boundary conditions.",
    ],
    conclusion: `While the mainstream view on ${kw} has merit, critical analysis reveals underexamined assumptions and at least 2 significant edge cases where the standard explanation fails. A more nuanced, probabilistic stance is warranted.`,
    confidence: 64,
  };

  const probabilistic: AgentResult = {
    agentName: "Probabilistic",
    persona: "Bayesian Analyst",
    color: "#37D67A",
    glowColor: "rgba(55,214,122,0.2)",
    reasoningSteps: [
      `Setting prior probability P(H) based on base rates for questions about ${kw}: Prior ≈ 0.55 based on domain knowledge.`,
      `Updating with evidence E₁ (direct observation), E₂ (expert consensus), E₃ (empirical data). Computing P(H|E) via Bayes' theorem.`,
      "Posterior estimate: P(H|E₁,E₂,E₃) ≈ 0.74. Confidence interval: [0.61, 0.87] at 95% CI. Expected value calculation: E[outcome] = Σ P(xᵢ) × V(xᵢ).",
      "Sensitivity analysis: How much does the conclusion change if priors shift ±20%? Result is robust — posterior stays above 0.65 even under pessimistic priors.",
    ],
    conclusion: `Bayesian analysis yields a posterior probability of ~74% that the primary hypothesis about ${kw} is correct. Uncertainty bounds are moderate. Decision theory recommends acting on this estimate while gathering additional evidence to narrow the interval.`,
    confidence: 74,
  };

  return [scientific, logical, creative, critical, probabilistic];
}

export function synthesizeAnswer(agents: AgentResult[], query: string): string {
  const kw = extractKeywords(query).slice(0, 3).join(", ") || "this topic";
  const avgConf = Math.round(
    agents.reduce((s, a) => s + a.confidence, 0) / agents.length,
  );
  return `After multi-agent analysis of "${query.slice(0, 80)}${query.length > 80 ? "..." : ""}", the swarm converges on the following synthesis:\n\nThe question about ${kw} is best understood through multiple lenses. Empirically, the scientific evidence provides a strong mechanistic foundation (confidence: ${agents[0].confidence}%). Logically, the argument is internally consistent with no formal fallacies detected. From a probabilistic standpoint, Bayesian updating yields a posterior of ~74% for the primary hypothesis. The creative reframing opens additional solution paths, while critical analysis highlights 2 key assumptions that warrant further investigation.\n\nSwarm consensus confidence: ${avgConf}%. The preponderance of evidence supports the affirmative position, with the caveat that edge cases identified by the critical agent deserve attention in high-stakes applications.`;
}

export function getTopics(query: string): string[] {
  return extractKeywords(query).slice(0, 5);
}
