package com.aprende.tienda.producto;

import java.util.Optional;

import org.junit.jupiter.api.Test;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ProductoController.class)
class ProductoControllerTest {

    @Autowired
    MockMvc mockMvc; // el "cliente HTTP" de prueba

    @MockitoBean
    ProductoService service; // el service FALSO

    @Test
    void buscar_responde200_siExiste() throws Exception {
        // PREPARAR
        when(service.buscar(1)).thenReturn(Optional.of(new ProductoResponse(1, "Pan", 2.0)));

        // EJECUTAR y VERIFICAR
        mockMvc.perform(get("/productos/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nombre").value("Pan"));

        verify(service, never()).crear(any());
    }

    @Test
    void buscar_responde404_siNoExiste() throws Exception {
        // PREPARAR
        when(service.buscar(99)).thenReturn(Optional.empty());

        // EJECUTAR y VERIFICAR
        mockMvc.perform(get("/productos/99"))
                .andExpect(status().isNotFound());
    }

    @Test
    void crear_responde400_siElNombreEstaVacio() throws Exception {
        // EJECUTAR y VERIFICAR
        mockMvc.perform(post("/productos")
                .contentType("application/json")
                .content("{\"nombre\": \"\", \"precio\": 2.0}"))
                .andExpect(jsonPath("$.nombre").value("El nombre es obligatorio"))
                .andExpect(status().isBadRequest());

        verify(service, never()).crear(any());
    }
}