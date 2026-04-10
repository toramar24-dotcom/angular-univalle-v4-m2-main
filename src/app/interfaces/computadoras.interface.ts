export interface Computadoras {
    Computadoras: Computadoras[];
}

export interface Computadoras {
    id:   number;
    Marca:  string;
    Modelo: string;
    precio: number;
    Estado: Role;
}
export enum Role {
    DISP = 'DISP',
    VEND = 'VEND'
}