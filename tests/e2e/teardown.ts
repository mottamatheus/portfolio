import { execSync } from 'node:child_process';
export default function teardown() {
  execSync('astro preview stop', { stdio: 'ignore' });
}
