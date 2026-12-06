import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAlgoVoiAgentTrustBenchDiscoveryApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://{defaultHost}")),
    defaultHost: s.of(s.defaulted(s.string(), "www.example.com")),
  },
  defaultAlgoVoiAgentTrustBenchDiscoveryApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://agent-trust-bench.algovoi.co.uk")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAlgoVoiAgentTrustBenchDiscoveryApi: resolveBaseUrl(
      defaultAlgoVoiAgentTrustBenchDiscoveryApiServer(options),
    ),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAlgoVoiAgentTrustBenchDiscoveryApi: (subPath) => ({
      baseUrl: base.defaultAlgoVoiAgentTrustBenchDiscoveryApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: {
      defaultHost: serverSchemas.default.defaultHost.decode(options.serverOptions?.default?.defaultHost),
    },
  };
}

function defaultAlgoVoiAgentTrustBenchDiscoveryApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAlgoVoiAgentTrustBenchDiscoveryApi.baseUrl.decode(
      options.serverOptions?.defaultAlgoVoiAgentTrustBenchDiscoveryApi?.baseUrl,
    ),
  };
}
