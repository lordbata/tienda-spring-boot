package com.aprende.tienda.producto;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

@Service
public class ProductoService {

    private final ProductoRepository repository;          // ← el campo

    public ProductoService(ProductoRepository repository) { // ← el constructor
        this.repository = repository;
    }

    public List<Producto> listar() {
        return repository.findAll();                      // ← ya lo puedes usar
    }

    public Optional<Producto> buscar(int id) {
        return repository.findById(id);
    }

    public Producto crear(Producto producto) {
        producto.setId(null);
        return repository.save(producto);
    }

    public Optional<Producto> actualizar(int id, Producto nuevo) {
        nuevo.setId(id);
        if(repository.existsById(id)) {
            return Optional.of(repository.save(nuevo));
        } else {
            return Optional.empty();
        }
    }

    public boolean borrar(int id) {
        if(repository.existsById(id)) {
            repository.deleteById(id);
            return true;
        } else {
            return false;
        }
    }
}