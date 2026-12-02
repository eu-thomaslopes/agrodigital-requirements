/**
 * Catálogo semântico dos épicos exibidos na Área de Trabalho do AgroDigital.
 * `icon` referencia um SVG da coleção técnica em `public/icons/lucide/`.
 * O script `npm run icons:sync` materializa aliases estáveis em
 * `public/icons/entidades/<slug>.svg`.
 */
export const entityIcons = [
  { module: 'geral', slug: 'pessoa-fisica', label: 'Pessoa Física', icon: 'user-round' },
  { module: 'geral', slug: 'pessoa-juridica', label: 'Pessoa Jurídica', icon: 'id-card' },

  { module: 'animal', slug: 'estabelecimento-agroindustrial-poa-outras-inspecoes', label: 'Estabelecimento Agroindustrial POA - Outras Inspeções', icon: 'factory' },
  { module: 'animal', slug: 'exploracao-pecuaria', label: 'Exploração Pecuária', icon: 'hexagon' },

  { module: 'rebanho', slug: 'ajuste-de-rebanho', label: 'Ajuste de Rebanho', icon: 'sliders-horizontal' },
  { module: 'rebanho', slug: 'lancamento-de-rebanho', label: 'Lançamento de Rebanho', icon: 'move-up-right' },
];

export const entityIconBySlug = new Map(entityIcons.map((entity) => [entity.slug, entity]));
