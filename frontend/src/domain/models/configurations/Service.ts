

import type { User } from "../User"


export interface Service{
    id: string,
    name: string,
    url: string,
    description: string,
    createdBy: User

}