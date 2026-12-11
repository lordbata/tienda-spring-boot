package com.aprende.tienda.producto;

public record ProductoResponse(Integer id, String nombre, double precio) {

    public static ProductoResponse desde(Producto p) {
        return new ProductoResponse(p.getId(), p.getNombre(), p.getPrecio());
    }
}