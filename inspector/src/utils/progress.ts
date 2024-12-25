import chalk from 'chalk';
import ora, { Ora } from 'ora';

export interface ProgressStats {
  total: number;
  completed: number;
  failed: number;
  services: number;
  folders: number;
  layers: number;
  elapsedTime: number;
}

export class ProgressTracker {
  private stats: ProgressStats;
  private spinner: Ora;
  private startTime: number;
  private updateInterval: NodeJS.Timeout;

  public get elapsedTime(): number {
    return Date.now() - this.startTime;
  }

  constructor() {
    this.stats = {
      total: 0,
      completed: 0,
      failed: 0,
      services: 0,
      folders: 0,
      layers: 0,
      elapsedTime: 0,
    };
    this.startTime = Date.now();
    this.spinner = ora();

    // Update progress every 500ms
    this.updateInterval = setInterval(() => this.updateProgress(), 500);
  }

  incrementTotal(count = 1) {
    this.stats.total += count;
    this.updateProgress();
  }

  incrementCompleted(count = 1) {
    this.stats.completed += count;
    this.updateProgress();
  }

  incrementFailed() {
    this.stats.failed++;
    this.updateProgress();
  }

  updateServiceStats(services = 0, folders = 0, layers = 0) {
    this.stats.services += services;
    this.stats.folders += folders;
    this.stats.layers += layers;
  }

  private getElapsedTime(): string {
    const seconds = (Date.now() - this.startTime) / 1000;
    return seconds < 60 ? `${seconds.toFixed(1)}s` : `${Math.floor(seconds / 60)}m ${(seconds % 60).toFixed(0)}s`;
  }

  private updateProgress() {
    const progress = this.stats.total ? ((this.stats.completed / this.stats.total) * 100).toFixed(1) : '0.0';

    const status = [
      `Progress: ${progress}%`,
      `[${this.stats.completed}/${this.stats.total}]`,
      `Failed: ${this.stats.failed}`,
      `Time: ${this.getElapsedTime()}`,
      `\n${chalk.dim('Services:')} ${this.stats.services}`,
      `${chalk.dim('Folders:')} ${this.stats.folders}`,
      `${chalk.dim('Layers:')} ${this.stats.layers}`,
    ].join(' ');

    this.spinner.text = status;
  }

  start(text: string) {
    this.spinner.start(text);
  }

  succeed(text?: string) {
    this.spinner.succeed(text);
  }

  fail(text?: string) {
    this.spinner.fail(text);
  }

  stop() {
    clearInterval(this.updateInterval);
    this.spinner.stop();
  }

  getFinalStats(): ProgressStats {
    return {
      total: this.stats.total,
      completed: this.stats.completed,
      failed: this.stats.failed,
      services: this.stats.services,
      folders: this.stats.folders,
      layers: this.stats.layers,
      elapsedTime: this.stats.elapsedTime,
    };
  }
} 