package com.aprende.tienda;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

@Service
public class ProductoService {

    private final List<Producto> productos = new ArrayList<>(List.of(
            new Producto(1, "Pan", 2),
            new Producto(2, "Cereal", 2.5),
            new Producto(3, "Harina", 3.5),
            new Producto(4, "Tomate", 5)));

    public List<Producto> listar() {
        return productos;
    }

    public Optional<Producto> buscar(int id) {
        return productos.stream()
                .filter(producto -> producto.getId() == id) // ← tú completas la condición
                .findFirst(); // si está vacía → 404
    }

    public Producto crear(Producto producto) {
        productos.add(producto);
        return producto;
    }

    public Optional<Producto> actualizar(int id, Producto nuevo) {
        for (int i = 0; i < productos.size(); i++) {
            if (productos.get(i).getId() == id) {
                productos.set(i, nuevo);
                return Optional.of(nuevo);
            }
        }
        return Optional.empty();
    }

    public boolean borrar(int id) {
        return productos.removeIf(producto -> producto.getId() == id);
    }
}