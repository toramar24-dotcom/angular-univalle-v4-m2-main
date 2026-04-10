import { Routes } from "@angular/router";

export const computadorasRoutes: Routes = [ 

    { path: '', 
        loadComponent: () => import('../../pages/computadoras/computadoras')   
    },

    {   path: 'create-computadoras',
        loadComponent: () => import('../../components/computadoras/computadoras-create/computadoras-create.component')
    },

    {   path: ':id',
        loadComponent: () => import('../../components/computadoras/computadoras-by-id/computadoras-by-id')
    },

    {   path: '**',
        redirectTo: ''

    }
];

export default computadorasRoutes;