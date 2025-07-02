import express from 'express';
import path from 'path';
import chalk from 'chalk';
import open from 'open';

interface ServeOptions {
  port?: string;
  open?: boolean;
}

export async function serveDocs(directory: string = './docs-output', options: ServeOptions) {
  const app = express();
  const port = parseInt(options.port || '3000');
  const serveDir = path.resolve(directory);
  
  // Serve static files
  app.use(express.static(serveDir));
  
  // Handle SPA routing
  app.get('*', (req, res) => {
    res.sendFile(path.join(serveDir, 'index.html'));
  });
  
  app.listen(port, () => {
    console.log(chalk.green('Documentation server started!'));
    console.log(chalk.blue('Local:'), chalk.cyan(`http://localhost:${port}`));
    console.log(chalk.blue('Serving:'), chalk.gray(serveDir));
    
    if (options.open) {
      open(`http://localhost:${port}`);
    }
  });
}