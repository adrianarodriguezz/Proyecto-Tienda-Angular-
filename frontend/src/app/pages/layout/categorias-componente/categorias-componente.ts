import { Component, OnInit, signal } from '@angular/core';
import { Categoria } from '../../../core/models/categoria.model';
import { CategoriaService } from '../../../core/services/categoria.service';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-categorias-componente',
  styleUrl: './categorias-componente.css',
  templateUrl: './categorias-componente.html',
})
export class CategoriasComponente implements OnInit {
  listaCategorias = signal<Categoria[]>([])
  idCategoria = signal<number | null>(null)
  nombre = signal<string>('')

  filtroNombre = signal<string>('')
  modoEdicion = signal<boolean>(false)

  constructor(private categoriaService : CategoriaService){}

  ngOnInit(): void {
    this.cargarCategorias()
  }

  cargarCategorias(){
    this.categoriaService.listar().subscribe({
      next: (data) => this.listaCategorias.set(data),
      error: (err) => console.error("Error al cargar categorias",err)
    })
  }

  buscar(){
    const texto = this.filtroNombre()
    if(!texto.trim()){
      this.cargarCategorias()
      return
    }
    this.categoriaService.buscarPorNombre(texto).subscribe({
      next: (data) => this.listaCategorias.set(data),
      error: (err) => console.error("Error al buscar categorias", err)
    })
  }

  guardar(){
    if(!this.nombre().trim()) return

    const payload : Categoria = { nombre: this.nombre() }

    this.categoriaService.insertar(payload).subscribe({
      next:() =>{
        this.cargarCategorias();
        this.limpiar()
      },
      error: (err) => console.error("Error al guardar categoria", err)
    })
  }

  editar(cat:Categoria){
    this.modoEdicion.set(true)
    this.idCategoria.set(cat.idcategoria || null)
    this.nombre.set(cat.nombre)
  }

  eliminar(id? :number){
    if(!id) return
    if(confirm("Est[a seguro de eliminar esta categor[ia?")){
      this.categoriaService.eliminar(id).subscribe({
        next: () => {
          this.cargarCategorias()
        }
      })
    }
  }

  limpiar(){
    this.idCategoria.set(null)
    this.nombre.set('')
  }

  actualizar(){

  }
}