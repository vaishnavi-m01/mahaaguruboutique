
export interface EnvironmentConfig {
  apiBaseUrl: string;
  apiTimeout: number;
  enableLogging: boolean;
  enableAnalytics: boolean;
  version: string;
}

// Environment configurations
const environments: Record<string, EnvironmentConfig> = {
  development: {
    apiBaseUrl: 'https://riyatuitionapp.onrender.com/api/',
    apiTimeout: 60000,
    enableLogging: true,
    enableAnalytics: false,
    version: '1.0.0-dev',
  },
  staging: {
    apiBaseUrl: 'https://riyatuitionapp.onrender.com/api/',
    apiTimeout: 60000,
    enableLogging: true,
    enableAnalytics: true,
    version: '1.0.0-staging',
  },
  production: {
    apiBaseUrl: 'https://riyatuitionapp.onrender.com/api/',
    apiTimeout: 60000,
    enableLogging: false,
    enableAnalytics: true,
    version: '1.0.0',
  },
};

// Get current environment (defaults to development)
const getCurrentEnvironment = (): string => {
  // In React Native, you can use __DEV__ to detect development mode
  // For production builds, you can use environment variables or build configurations
  if (__DEV__) {
    return 'development';
  }

  
  return 'production';
};

export const currentEnvironment = getCurrentEnvironment();
export const config: EnvironmentConfig = environments[currentEnvironment];

// Validation function to ensure required config is present
export const validateConfig = (): boolean => {
  const requiredFields: (keyof EnvironmentConfig)[] = ['apiBaseUrl', 'apiTimeout'];

  for (const field of requiredFields) {
    if (!config[field]) {
      console.error(`Missing required configuration: ${field}`);
      return false;
    }
  }

  // Validate HTTPS in production
  // if (currentEnvironment === 'production' && !config.apiBaseUrl.startsWith('https://')) {
  //   console.error('Production API must use HTTPS');
  //   return false;
  // }
  // Optional warning for HTTP, but allow it
  if (currentEnvironment === 'production' && config.apiBaseUrl.startsWith('http://')) {
    console.warn('⚠️ Production API is using HTTP instead of HTTPS');
  }


  return true;
};

// Initialize and validate configuration
if (!validateConfig()) {
  throw new Error('Invalid environment configuration');
}

export default config;
