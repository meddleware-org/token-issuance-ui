import { vueApp } from '@meddleware/frontend-config/eslint'

// The fleet's Vue + TypeScript + accessibility + browser-compat config plus the chain-access boundary.
export default vueApp({ docs: true, name: 'token-issuance-ui', sui: true, ignores: ['docs/api/**'] })
