// Health + provider self-description.

export interface JobPlatformHealth {
  status: "ok" | "degraded" | "unavailable";
  provider: string;
  engineVersion: string;
}

export interface JobPlatformProviderDescriptor {
  id: string;
  engineVersion: string;
  capabilities: {
    searchJobs: boolean;
    getJob: boolean;
    similarJobs: boolean;
    getCompany: boolean;
    companyJobs: boolean;
    facets: boolean;
  };
}
