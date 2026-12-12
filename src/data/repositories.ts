export const REPOSITORY_IDS = [
  'app',
  'studio',
  'extension-sdk',
  'conversion',
  'producer',
  'dart-sdk',
  'client',
  'engine',
  'kumwe-engine',
  'content-model',
  'canonical-json',
  'localization',
  'secret-envelope',
  'sequence',
  'idempotency',
  'audit',
  'approval',
  'automation',
  'integration',
  'conversion-extension',
  'computation',
  'business-policy',
  'access-control',
  'access-context',
  'contribution',
  'interface-standard',
  'business-definition',
  'business-schema',
  'record-values',
  'record-model',
  'record-query',
  'reporting',
  'navigation',
  'administrator-contract',
  'portal-contract',
  'business-surface-contract',
  'transaction',
] as const;

export type RepositoryId = (typeof REPOSITORY_IDS)[number];

export type RepositoryGroup =
  'core' | 'tooling' | 'client' | 'foundation' | 'business-runtime' | 'delivery';

export type RepositoryStage =
  'release-candidate' | 'beta' | 'in-development' | 'published' | 'planned';

export interface RepositoryDefinition {
  readonly id: RepositoryId;
  readonly name: `kumwe/${string}`;
  readonly url: `https://github.com/kumwe/${string}`;
  readonly group: RepositoryGroup;
  readonly stage: RepositoryStage;
  readonly featured: boolean;
}

const repository = (
  id: RepositoryId,
  group: RepositoryGroup,
  stage: RepositoryStage,
  featured = false,
): RepositoryDefinition => ({
  id,
  name: `kumwe/${id}`,
  url: `https://github.com/kumwe/${id}`,
  group,
  stage,
  featured,
});

// Track availability separately from whether the repository is featured.
export const repositories = [
  repository('app', 'core', 'release-candidate', true),
  repository('studio', 'core', 'beta', true),
  repository('extension-sdk', 'tooling', 'published', true),
  repository('conversion', 'tooling', 'published', true),
  repository('producer', 'tooling', 'published', true),
  repository('dart-sdk', 'client', 'in-development', true),
  repository('client', 'client', 'planned', true),
  repository('engine', 'core', 'published', true),
  repository('kumwe-engine', 'foundation', 'published'),
  repository('content-model', 'foundation', 'published'),
  repository('canonical-json', 'foundation', 'published'),
  repository('localization', 'foundation', 'published'),
  repository('secret-envelope', 'foundation', 'published'),
  repository('sequence', 'foundation', 'published'),
  repository('idempotency', 'foundation', 'published'),
  repository('audit', 'foundation', 'published'),
  repository('approval', 'foundation', 'published'),
  repository('automation', 'foundation', 'published'),
  repository('integration', 'foundation', 'published'),
  repository('conversion-extension', 'foundation', 'published'),
  repository('computation', 'foundation', 'published'),
  repository('business-policy', 'business-runtime', 'published'),
  repository('access-control', 'business-runtime', 'published'),
  repository('access-context', 'business-runtime', 'published'),
  repository('contribution', 'business-runtime', 'published'),
  repository('interface-standard', 'business-runtime', 'published'),
  repository('business-definition', 'business-runtime', 'published'),
  repository('business-schema', 'business-runtime', 'published'),
  repository('record-values', 'business-runtime', 'published'),
  repository('record-model', 'business-runtime', 'published'),
  repository('record-query', 'business-runtime', 'published'),
  repository('reporting', 'business-runtime', 'published'),
  repository('navigation', 'delivery', 'published'),
  repository('administrator-contract', 'delivery', 'published'),
  repository('portal-contract', 'delivery', 'published'),
  repository('business-surface-contract', 'delivery', 'published'),
  repository('transaction', 'foundation', 'published'),
] as const satisfies readonly RepositoryDefinition[];

export const featuredRepositories = repositories.filter((entry) => entry.featured);

export const packageRepositories = repositories.filter((entry) => !entry.featured);

export const packagesByGroup = Object.groupBy(packageRepositories, (entry) => entry.group);
