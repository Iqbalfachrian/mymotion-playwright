import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
    testDir: './tests',
    workers: 1,
    reporter: 'html',

    use: {
        baseURL: 'https://digital-dev.brilife.co.id',
        trace: 'retain-on-failure'
    },

    projects: [
        {
            name: 'setup',
            testMatch: '**/auth.setup.ts',
            use: { ...devices['Desktop Chrome']}
        },
        {
            name: 'login',
            testMatch: '**/login.spec.ts',
            use: { ...devices['Desktop Chrome']}
        },
        {
            name: 'authenticated',
            testMatch: ['**/session.spec.ts', '**/selectPolicy.spec.ts'], 
            dependencies: ['setup'],
            use: {
                ...devices['Desktop Chrome'],
                storageState: 'playwright/.auth/user.json'
            }
        },
    ],
});