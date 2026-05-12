export const ApiEndpoints = {
    latency: "/api/v1/backend-for-frontend/overview/latency-percentiles",
    oipmodule: "/api/v1/backend-for-frontend/status-page",
    overall: "/api/v1/backend-for-frontend/overview",
    submodule: "/api/v1/backend-for-frontend/status-page",
    incidentID: "/api/v1/incidents/:id",
    incidentHistory: "/api/v1/incidents/history",
    latencyTopServices: "/api/v1/backend-for-frontend/overview/top-service-latency",
    kafkasummary: "/api/v1/overview/kafka-summary",
} as const;

export type ApiEndpointKey = keyof typeof ApiEndpoints;
