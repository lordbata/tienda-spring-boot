package com.aprende.tienda;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class SaludoController {

    @GetMapping("/hola")
    public String hola() {
        return "Hola desde Spring Boot";
    }

    @GetMapping("/adios")
    public String adios() {
        return "Hasta luego";
    }
}