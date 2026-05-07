import chalk from "chalk";
import fetch from "cross-fetch";
import * as fs from "fs-extra";
import pLimit from "p-limit";
import * as path from "path";
import {ProgressTracker} from "../utils/progress";
import {print} from "../utils/logger";
import {generateTypes} from "./generate";

interface ScrapeOptions {
  concurrent: string;
  timeout: string;
  output: string;
}

// Fetch with timeout utility
async function fetchWithTimeout(
  url: string,
  timeout: number,
  progress: ProgressTracker,
): Promise<any> {
  progress.incrementTotal();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(
      `${url}${url.includes("?") ? "&" : "?"}f=json`,
      {
        signal: controller.signal,
      },
    );
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    progress.incrementCompleted();
    return data;
  } catch (error: unknown) {
    clearTimeout(timeoutId);
    progress.incrementFailed();
    throw new Error(`Failed fetching ${url}: ${error.message}`);
  }
}

// Fetch all URLs concurrently with limit
async function fetchAllConcurrently<T>(
  urls: string[],
  limit: pLimit.Limit,
  timeout: number,
  progress: ProgressTracker,
): Promise<T[]> {
  const promises = urls.map(url =>
    limit(() =>
      fetchWithTimeout(url, timeout, progress).catch(error => ({
        error: error.message,
      })),
    ),
  );
  return Promise.all(promises);
}

// Traverse directory recursively to build services tree
async function traverseDirectory(
  baseUrl: string,
  currentPath: string,
  options: {limit: pLimit.Limit; timeout: number; progress: ProgressTracker},
): Promise<any> {
  const {limit, timeout, progress} = options;
  const url = `${baseUrl}${currentPath}`;

  try {
    const response = await fetchWithTimeout(url, timeout, progress);

    const node: unknown = {
      name: currentPath || "root",
      url,
      timestamp: new Date().toISOString(),
    };

    // Update stats and process services
    if (response.services?.length) {
      progress.updateServiceStats(response.services.length);
      const serviceUrls = response.services.map(
        (service: unknown) =>
          `${baseUrl}${currentPath}/${service.name}/${service.type}`,
      );

      const serviceDetails = await fetchAllConcurrently(
        serviceUrls,
        limit,
        timeout,
        progress,
      );
      node.services = serviceDetails.map((details, index) => ({
        ...(response.services[index] as object),
        ...(details as object),
        url: serviceUrls[index],
      }));
    }

    // Process folders
    if (response.folders?.length) {
      progress.updateServiceStats(0, response.folders.length);
      const folderPromises = response.folders.map((folder: string) =>
        traverseDirectory(baseUrl, `${currentPath}/${folder}`, options),
      );
      node.folders = await Promise.all(folderPromises);
    }

    // Process layers
    if (response.layers?.length) {
      progress.updateServiceStats(0, 0, response.layers.length);
      const layerUrls = response.layers.map(
        (layer: unknown) => `${url}/layers/${layer.id}`,
      );
      const layerDetails = await fetchAllConcurrently(
        layerUrls,
        limit,
        timeout,
        progress,
      );
      node.layers = layerDetails;
    }

    return node;
  } catch (error: unknown) {
    return {
      name: currentPath,
      url,
      error: error.message,
    };
  }
}

// Log summary of scraping process
function logSummary(progress: ProgressTracker, filename: string) {
  const stats = progress.getFinalStats();
  const duration = progress.elapsedTime / 1000;

  print("\n" + chalk.green("✨ Scraping Summary:"));
  print(chalk.gray("────────────────────"));
  print(chalk.cyan(`Total Requests: ${stats.total}`));
  print(chalk.green(`Successful: ${stats.completed}`));
  print(chalk.red(`Failed: ${stats.failed}`));
  print(chalk.yellow(`Services Found: ${stats.services}`));
  print(chalk.yellow(`Folders Traversed: ${stats.folders}`));
  print(chalk.yellow(`Layers Discovered: ${stats.layers}`));
  print(chalk.gray(`Duration: ${duration.toFixed(2)} seconds`));
  print(chalk.gray(`Output: ${filename}`));
  print(chalk.gray(`Types: ${path.join(path.dirname(filename), "arcgis.ts")}`));
}

export async function scrapeServices(
  baseUrl: string,
  options: ScrapeOptions,
): Promise<void> {
  const CONCURRENT_REQUESTS = parseInt(options.concurrent, 10);
  const TIMEOUT_MS = parseInt(options.timeout, 10);
  const limit = pLimit(CONCURRENT_REQUESTS);
  const progress = new ProgressTracker();

  print(chalk.blue(`Starting to scrape services from ${baseUrl}`));
  progress.start("Initializing...");

  try {
    const tree = await traverseDirectory(baseUrl, "", {
      limit,
      timeout: TIMEOUT_MS,
      progress,
    });
    const hostname = new URL(baseUrl).hostname;
    const timestamp = Date.now();
    const filename = path.join(
      options.output,
      `services_tree_${hostname}_${timestamp}.json`,
    );

    // Ensure output directory exists
    await fs.mkdir(options.output, {recursive: true});

    progress.succeed("Scraping completed! Writing results...");
    await fs.writeFile(filename, JSON.stringify(tree, null, 2));

    // Generate types automatically
    progress.start("Generating TypeScript interfaces...");
    await generateTypes(filename, {output: options.output});
    progress.succeed("TypeScript interfaces generated!");

    logSummary(progress, filename);
  } catch (error: unknown) {
    progress.fail(chalk.red("Error during scraping:", error.message));
    process.exit(1);
  } finally {
    progress.stop();
  }
}
