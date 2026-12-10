package com.aprende.tienda;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class SaludoController {

    @GetMapping("/hola")
    public String hola() {
        return "Hola con DevTools";
    }

    @GetMapping("/adios")
    public String adios() {
        return "Hasta luego";
    }
}