import chalk from 'chalk';
import { Command } from 'commander';
import fetch from 'cross-fetch';
import inquirer from 'inquirer';
import { generateTypes, TypeGenerationOptions } from './commands/generate';
import { scrapeServices } from './commands/scrape';
import configManagerInstance from './utils/config';
import { DiscoveryResult, EndpointDiscovery } from './utils/discover';

interface ScrapeAnswers {
  endpoint: string;
  url?: string;
  concurrent: number;
  timeout: number;
  output: string;
}

interface ActionAnswer {
  action: 'scrape' | 'generate' | 'discover' | 'exit';
}

interface AgainAnswer {
  again: boolean;
}

interface EndpointChoice {
  name: string;
  value: string;
  short: string;
  disabled?: boolean | string;
}

interface SaveChoice {
  action: 'yes' | 'no' | 'review';
}

interface EndpointReview {
  endpoint: string;
  save: boolean;
}

const program = new Command();
const configManager = configManagerInstance;

// CLI styling
const styles = {
  header: chalk.bold.cyan,
  subHeader: chalk.dim.cyan,
  success: chalk.green,
  error: chalk.red,
  warning: chalk.yellow,
  info: chalk.blue,
  dim: chalk.dim,
  highlight: chalk.cyan,
  separator: chalk.dim('─'.repeat(50)),
  logo: chalk.cyan(`
   _____                           __            
  /  _  \\   ____________    ____ |  |   ______  
 /  /_\\  \\ /  ___/\\__  \\ _/ ___\\|  |  /  ___/  
/    |    \\\\___ \\  / __ \\\\  \\___|  |__\\___ \\   
\\____|__  /____  >(____  /\\___  >____/____  >  
        \\/     \\/      \\/     \\/          \\/   
    Inspector CLI - ArcGIS Service Explorer
  `)
};

async function checkEndpointHealth(url: string, timeout: number): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);
    
    const response = await fetch(url, { 
      signal: controller.signal,
      headers: { 'Accept': 'application/json' }
    });
    
    clearTimeout(timeoutId);
    return response.ok;
  } catch {
    return false;
  }
}

async function formatEndpointChoices(): Promise<EndpointChoice[]> {
  console.log(styles.info('\nChecking endpoint health...'));
  
  const endpoints = configManager.listEndpoints();
  const choices: EndpointChoice[] = [];
  const spinner = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  let spinnerIdx = 0;
  
  for (const endpoint of endpoints) {
    process.stdout.write(`\r${spinner[spinnerIdx]} Checking ${endpoint.name}...`);
    spinnerIdx = (spinnerIdx + 1) % spinner.length;
    
    const isHealthy = await checkEndpointHealth(endpoint.url, 5000);
    choices.push({
      name: `${endpoint.name} (${endpoint.category})`,
      value: `${endpoint.category}:${endpoint.id}`,
      short: endpoint.name,
      disabled: isHealthy ? false : 'Unreachable'
    });
  }
  
  process.stdout.write('\r\x1b[K'); // Clear the last status line
  console.log(styles.success('Endpoint health check complete!\n'));
  
  return choices;
}

async function promptForTypeGenerationOptions(): Promise<Partial<TypeGenerationOptions>> {
  const { advanced } = await inquirer.prompt<{ advanced: boolean }>({
    type: 'confirm',
    name: 'advanced',
    message: 'Would you like to configure advanced type generation options?',
    default: false,
  });

  if (!advanced) return {};

  return inquirer.prompt([
    {
      type: 'list',
      name: 'outputStyle',
      message: 'Output style:',
      choices: [
        { name: 'Single file', value: 'single' },
        { name: 'Split by type', value: 'split' },
      ],
    },
    {
      type: 'list',
      name: 'acronymStyle',
      message: 'Acronym style:',
      choices: [
        { name: 'Original (e.g., URL)', value: 'original' },
        { name: 'Camel case (e.g., url)', value: 'camel' },
        { name: 'Pascal case (e.g., Url)', value: 'pascal' },
      ],
    },
    {
      type: 'number',
      name: 'indentationSpaces',
      message: 'Indentation spaces:',
      default: 2,
      validate: (value) => value >= 0 && value <= 8,
    },
    {
      type: 'confirm',
      name: 'runtimeChecks',
      message: 'Include runtime type checks?',
      default: false,
    },
    {
      type: 'confirm',
      name: 'explicitTypes',
      message: 'Use explicit type unions?',
      default: true,
    },
    {
      type: 'confirm',
      name: 'inferEnums',
      message: 'Infer enums from string literals?',
      default: true,
    },
    {
      type: 'confirm',
      name: 'inferDateTimes',
      message: 'Infer date/time types?',
      default: true,
    },
  ]);
}

async function promptYesNo(message: string, defaultValue: boolean = true): Promise<boolean> {
  const { value } = await inquirer.prompt<{ value: boolean }>({
    type: 'expand',
    name: 'value',
    message,
    default: defaultValue ? 0 : 1, // Index of default choice
    choices: [
      {
        key: 'y',
        name: 'Yes',
        value: true
      },
      {
        key: 'n',
        name: 'No',
        value: false
      }
    ]
  });
  return value;
}

async function reviewEndpoints(results: DiscoveryResult[]): Promise<DiscoveryResult[]> {
  const savedEndpoints: DiscoveryResult[] = [];
  const reviews: EndpointReview[] = [];

  // Display all endpoints with their details
  console.log(styles.info('\nEndpoint Review:'));
  for (const result of results) {
    console.log(styles.highlight(`\n${result.name} (${result.category}):`));
    for (const url of result.urls) {
      console.log(styles.dim(`  - ${url}`));
      if (result.metadata?.[url]) {
        const metadata = result.metadata[url];
        if (metadata.version) {
          console.log(styles.dim(`    Version: ${metadata.version}`));
        }
        if (metadata.serviceType) {
          console.log(styles.dim(`    Type: ${metadata.serviceType}`));
        }
        if (metadata.description) {
          console.log(styles.dim(`    Description: ${metadata.description}`));
        }
      }
      
      const { save } = await inquirer.prompt<{ save: boolean }>({
        type: 'expand',
        name: 'save',
        message: `Save ${styles.dim(url)}?`,
        default: 0,
        choices: [
          {
            key: 'y',
            name: 'Yes',
            value: true
          },
          {
            key: 'n',
            name: 'No',
            value: false
          }
        ]
      });
      
      reviews.push({ endpoint: url, save });
    }
  }

  // Create new results based on review choices
  for (const result of results) {
    const savedUrls = result.urls.filter(url => 
      reviews.find(r => r.endpoint === url)?.save
    );
    
    if (savedUrls.length > 0) {
      savedEndpoints.push({
        ...result,
        urls: savedUrls,
        metadata: result.metadata ? Object.fromEntries(
          savedUrls.map(url => [url, result.metadata![url]])
        ) : undefined
      });
    }
  }

  return savedEndpoints;
}

async function runDiscovery(): Promise<void> {
  console.clear();
  console.log(styles.logo);
  console.log(styles.separator);
  console.log(styles.subHeader('Endpoint Discovery'));
  console.log(styles.separator);

  // Load config at the start
  await configManager.loadConfig();

  if (!await promptYesNo('This will search for ArcGIS endpoints from cities and counties. Continue?')) {
    return;
  }

  console.log(styles.info('\nSearching for endpoints... Press Ctrl+C to stop at any time.\n'));
  
  let shouldStop = false;
  let totalFound = 0;
  let totalChecked = 0;
  let totalValid = 0;
  const results: DiscoveryResult[] = [];
  const startTime = Date.now();

  // Handle Ctrl+C
  process.on('SIGINT', async () => {
    shouldStop = true;
    process.stdout.write('\r\x1b[K'); // Clear the current line
    console.log(styles.warning('\n\nSearch interrupted. Processing results...\n'));
  });

  try {
    await EndpointDiscovery.discoverEndpoints({
      onProgress: (entity, category, found, total) => {
        const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
        const percent = ((found / total) * 100).toFixed(1);
        process.stdout.write(`\r\x1b[K`); // Clear the current line
        process.stdout.write(
          `${styles.info(`Searching ${category}`)} | ` +
          `Current: ${styles.highlight(entity)} | ` +
          `Progress: ${styles.highlight(`${found}/${total} (${percent}%)`)} | ` +
          `Found: ${styles.success(totalFound.toString())} | ` +
          `Checked: ${styles.dim(totalChecked.toString())} | ` +
          `Valid: ${styles.success(totalValid.toString())} | ` +
          `Time: ${styles.dim(`${elapsed}s`)}`
        );
      },
      onResult: (result) => {
        results.push(result);
        totalFound += result.urls.length;

        // If we found some endpoints, ask if user wants to stop
        if (totalFound > 0 && totalFound % 5 === 0) {
          process.stdout.write('\n');
          promptYesNo(
            `Found ${totalFound} endpoints (${totalValid} valid out of ${totalChecked} checked). Would you like to stop searching?`,
            false
          ).then(stop => {
            if (stop) shouldStop = true;
          });
        }
      },
      onValidation: (stats) => {
        totalChecked = stats.totalChecked;
        totalValid = stats.totalValid;
      },
      shouldContinue: () => !shouldStop
    });

    process.stdout.write('\r\x1b[K'); // Clear the progress line
    console.log(styles.success(`\nSearch complete! Found ${totalFound} endpoints (${totalValid} valid out of ${totalChecked} checked).\n`));
    
    if (results.length > 0) {
      const { action } = await inquirer.prompt<SaveChoice>({
        type: 'list',
        name: 'action',
        message: 'Would you like to save these endpoints to your config?',
        prefix: '💾',
        choices: [
          { name: 'Yes - Save all', value: 'yes' },
          { name: 'No - Discard all', value: 'no' },
          { name: 'Review - Choose which to save', value: 'review' }
        ]
      });

      if (action === 'yes') {
        await EndpointDiscovery.updateConfig(results);
        console.log(styles.success('\nAll endpoints saved to config file!'));
      } else if (action === 'review') {
        const savedEndpoints = await reviewEndpoints(results);
        if (savedEndpoints.length > 0) {
          await EndpointDiscovery.updateConfig(savedEndpoints);
          console.log(styles.success(`\nSaved ${savedEndpoints.length} reviewed endpoints to config file!`));
        } else {
          console.log(styles.info('\nNo endpoints were selected for saving.'));
        }
      } else {
        console.log(styles.info('\nNo endpoints were saved.'));
      }

      // Display results
      console.log(styles.separator);
      console.log(styles.info('\nDiscovered Endpoints:'));
      for (const result of results) {
        console.log(styles.highlight(`\n${result.name} (${result.category}):`));
        for (const url of result.urls) {
          console.log(styles.dim(`  - ${url}`));
          if (result.metadata?.[url]) {
            const metadata = result.metadata[url];
            if (metadata.version) {
              console.log(styles.dim(`    Version: ${metadata.version}`));
            }
            if (metadata.serviceType) {
              console.log(styles.dim(`    Type: ${metadata.serviceType}`));
            }
            if (metadata.description) {
              console.log(styles.dim(`    Description: ${metadata.description}`));
            }
          }
        }
      }
    } else {
      console.log(styles.warning('\nNo endpoints found.'));
    }
  } catch (error: any) {
    console.error(styles.error('\nError:'), error.message);
  }
}

export async function interactive(): Promise<void> {
  try {
    await configManager.loadConfig();
    const defaults = configManager.getDefaults();

    while (true) {
      console.clear();
      console.log(styles.logo);
      console.log(styles.separator);

      const { action } = await inquirer.prompt<ActionAnswer>({
        type: 'list',
        name: 'action',
        message: 'What would you like to do?',
        prefix: '🤖',
        choices: [
          { name: '🔍  Scrape ArcGIS Services', value: 'scrape' },
          { name: '📝  Generate TypeScript Types', value: 'generate' },
          { name: '🌎  Discover New Endpoints', value: 'discover' },
          new inquirer.Separator(),
          { name: '👋  Exit', value: 'exit' }
        ]
      });

      if (action === 'exit') {
        console.clear();
        console.log(styles.logo);
        console.log(styles.info('\nGoodbye! 👋\n'));
        process.exit(0);
      }

      if (action === 'scrape') {
        console.clear();
        console.log(styles.logo);
        console.log(styles.separator);
        console.log(styles.subHeader('Service Scraping'));
        console.log(styles.separator);
        
        const endpointChoices = await formatEndpointChoices();
        const answers = await inquirer.prompt<ScrapeAnswers>([
          {
            type: 'list',
            name: 'endpoint',
            message: 'Select an ArcGIS endpoint:',
            prefix: '🌍',
            choices: [
              new inquirer.Separator('=== Predefined Endpoints ==='),
              ...endpointChoices,
              new inquirer.Separator('=== Custom Endpoint ==='),
              { name: '  Enter custom URL', value: 'custom' }
            ]
          },
          {
            type: 'input',
            name: 'url',
            message: 'Enter the ArcGIS services URL:',
            prefix: '🔗',
            when: (answers) => answers.endpoint === 'custom',
            validate: async (input: string) => {
              if (!input) return 'URL is required';
              const isHealthy = await checkEndpointHealth(input, 5000);
              return isHealthy ? true : 'Endpoint is not reachable';
            }
          },
          {
            type: 'number',
            name: 'concurrent',
            message: 'Number of concurrent requests:',
            prefix: '⚡',
            default: defaults.concurrent
          },
          {
            type: 'number',
            name: 'timeout',
            message: 'Request timeout (ms):',
            prefix: '⏱️',
            default: defaults.timeout
          },
          {
            type: 'input',
            name: 'output',
            message: 'Output directory:',
            prefix: '📁',
            default: defaults.output
          }
        ]);

        let url: string;
        if (answers.endpoint === 'custom') {
          if (!answers.url) {
            throw new Error('URL is required for custom endpoint');
          }
          url = answers.url;
        } else {
          const [category, id] = answers.endpoint.split(':');
          const endpoint = configManager.getEndpoint(category, id);
          url = endpoint.url;
          console.log(styles.info(`\nUsing endpoint: ${endpoint.name} (${url})`));
        }

        await scrapeServices(url, {
          concurrent: answers.concurrent.toString(),
          timeout: answers.timeout.toString(),
          output: answers.output
        });
      }

      if (action === 'generate') {
        console.clear();
        console.log(styles.logo);
        console.log(styles.separator);
        console.log(styles.subHeader('Type Generation'));
        console.log(styles.separator);

        const { inputFile } = await inquirer.prompt<{ inputFile: string }>({
          type: 'input',
          name: 'inputFile',
          message: 'Enter the path to the JSON file:',
          prefix: '📄',
          validate: (input: string) => input.length > 0 || 'File path is required'
        });

        const typeOptions = await promptForTypeGenerationOptions();
        await generateTypes(inputFile, { 
          output: defaults.output,
          ...typeOptions 
        });
      }

      if (action === 'discover') {
        await runDiscovery();
      }

      console.log(styles.separator);
      const { again } = await inquirer.prompt<AgainAnswer>({
        type: 'confirm',
        name: 'again',
        message: 'Would you like to perform another action?',
        prefix: '🔄',
        default: true
      });

      if (!again) {
        console.clear();
        console.log(styles.logo);
        console.log(styles.info('\nGoodbye! 👋\n'));
        process.exit(0);
      }
    }
  } catch (error: any) {
    console.error(styles.error('\nError:'), error.message);
    process.exit(1);
  }
}

program
  .name('inspector')
  .description('CLI tool for inspecting ArcGIS services')
  .version('1.0.0');

program
  .command('interactive')
  .description('Start the interactive CLI')
  .action(interactive);

program
  .command('discover')
  .description('Discover ArcGIS endpoints')
  .action(runDiscovery);

program.parse(); 