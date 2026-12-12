import type { ComponentProps } from 'react';

import type Feather from '@expo/vector-icons/Feather';

/** Every icon in the app comes from the Feather set. */
export type IconName = ComponentProps<typeof Feather>['name'];
