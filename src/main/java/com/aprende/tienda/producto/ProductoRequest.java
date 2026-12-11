package com.aprende.tienda.producto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public record ProductoRequest(
        @NotBlank(message = "El nombre es obligatorio")
        @Size(max = 50, message = "El nombre puede tener máximo 50 caracteres")
        String nombre,

        @Positive(message = "El precio debe ser mayor que 0")
        double precio
) {}
