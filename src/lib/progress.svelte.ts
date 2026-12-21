import { blank, merge, type Answers } from './scoring.ts';

type Saved = Record<string, Answers>;

async function request(path: string, init?: RequestInit): Promise<Response> {
  const response = await fetch(`/api/progress${path}`, init);
  if (!response.ok) throw new Error(`${path || '/'} answered ${response.status}`);
  return response;
}

/** Answers live here and are copied to the server. Nothing is written before the saved ones load. */
class Progress {
  topics = $state<Saved>({});
  loaded = $state(false);
  failed = $state(false);
  #unsaved = new Set<string>();
  #queue = Promise.resolve();

  /** Marks a topic as visited. */
  visit(topic: string): void {
    if (this.loaded && !this.topics[topic]) this.save(topic, blank());
  }

  save(topic: string, answers: Answers): void {
    this.topics[topic] = answers;
    this.#unsaved.add(topic);
    this.sync();
  }

  /** Loads if needed, then sends what is not saved yet. Runs never overlap, so the last answer wins. */
  sync(): void {
    this.#queue = this.#queue.then(() => this.#run());
  }

  async #run(): Promise<void> {
    try {
      if (!this.loaded) await this.#load();
      await Promise.all([...this.#unsaved].map((topic) => this.#send(topic)));
      this.failed = false;
    } catch (error) {
      console.warn('Progress is not saved:', error);
      this.failed = true;
    }
  }

  async #send(topic: string): Promise<void> {
    this.#unsaved.delete(topic);
    try {
      await request(`/${topic}`, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ answers: this.topics[topic] }),
      });
    } catch (error) {
      this.#unsaved.add(topic);
      throw error;
    }
  }

  async #load(): Promise<void> {
    const saved: Saved = await (await request('')).json();
    for (const [topic, answers] of Object.entries(saved)) {
      const local = this.topics[topic];
      this.topics[topic] = local ? merge(local, answers) : answers;
    }
    this.loaded = true;
  }
}

export const progress = new Progress();
progress.sync();
