import type { SchemaTypeDefinition } from 'sanity'

import { categoryType } from './category'
import { workType } from './work'

export const schemaTypes: SchemaTypeDefinition[] = [categoryType, workType]
