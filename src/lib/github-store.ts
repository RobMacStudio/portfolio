/**
 * In-memory store for the latest GitHub push event.
 * Updated via POST /api/webhook/github when a push is received.
 */

export interface GitHubCommit {
  sha: string;       // short (7-char) hash
  message: string;   // first line of commit message
  author: string;
  repo: string;
  pushedAt: string;  // ISO timestamp
}

let latestCommit: GitHubCommit | null = null;

export function setLatestCommit(c: GitHubCommit) {
  latestCommit = c;
}

export function getLatestCommit(): GitHubCommit | null {
  return latestCommit;
}
