export interface Usuario{
    idusuario?: number;
    nombres:string;
    apellidos:string;
    correo:string;
}

export interface AuthResponse{
    token: string;
    usuario: Usuario;
}