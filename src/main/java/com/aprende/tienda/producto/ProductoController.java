package com.aprende.tienda.producto;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;

@RestController
public class ProductoController {

    private final ProductoService service;

    public ProductoController(ProductoService service) {
        this.service = service;
    }

    @GetMapping("/productos")
    public List<ProductoResponse> listar() {
        return service.listar();
    }

    @GetMapping("/productos/{id}")
    public ResponseEntity<ProductoResponse> buscar(@PathVariable int id) { // Cambia int por Long si tu id es Long
        return service.buscar(id)
                .map(p -> ResponseEntity.ok(p)) // si hay producto → 200
                .orElse(ResponseEntity.notFound().build()); // si está vacía → 404
    }

    @PostMapping("/productos")
    public ResponseEntity<ProductoResponse> crear(@Valid @RequestBody ProductoRequest producto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.crear(producto));
    }

    @DeleteMapping("/productos/{id}")
    public ResponseEntity<Void> borrar(@PathVariable int id) {
        boolean removed = service.borrar(id);
        if (removed) {
            return ResponseEntity.noContent().build(); // 204
        } else {
            return ResponseEntity.notFound().build(); // 404
        }
    }

    @PutMapping("/productos/{id}")
    public ResponseEntity<ProductoResponse> actualizar(@PathVariable int id, @Valid @RequestBody ProductoRequest nuevo) {
        return service.actualizar(id, nuevo)
                .map(p -> ResponseEntity.ok(p)) // si hay producto → 200
                .orElse(ResponseEntity.notFound().build()); // si está vacía → 404
    }
}