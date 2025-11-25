import { z } from 'zod';
import { userSchema } from '../types/user.types';

export const createUserDTO = userSchema.pick({id: true, username: true, email: true, name: true, age: true})
export type createUserDTO = z.infer<typeof createUserDTO>;