package com.aprende.tienda.producto;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

@Service
public class ProductoService {

    private final ProductoRepository repository; // ← el campo

    public ProductoService(ProductoRepository repository) { // ← el constructor
        this.repository = repository;
    }

    public List<ProductoResponse> listar() {
        return repository.findAll().stream().map(p -> ProductoResponse.desde(p)).toList(); // ← ya lo puedes usar
    }

    public Optional<ProductoResponse> buscar(int id) {
        return repository.findById(id)
                .map(p -> ProductoResponse.desde(p));
    }

    public ProductoResponse crear(ProductoRequest producto) {
        Producto p = new Producto(null, producto.nombre(), producto.precio());
        return ProductoResponse.desde(repository.save(p));
    }

    public Optional<ProductoResponse> actualizar(int id, ProductoRequest nuevo) {
        if (repository.findById(id).isPresent()) {
            return Optional.of(ProductoResponse.desde(repository.save(new Producto(id, nuevo.nombre(), nuevo.precio()))));
        } else {
            return Optional.empty();
        }
    }

    public boolean borrar(int id) {
        if (repository.existsById(id)) {
            repository.deleteById(id);
            return true;
        } else {
            return false;
        }
    }
}