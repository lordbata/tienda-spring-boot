package com.aprende.tienda.producto;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class ProductoServiceTest {

    @Mock
    ProductoRepository repository;      // el repository FALSO

    @InjectMocks
    ProductoService service;            // el service REAL, con el falso adentro

    @Test
    void buscar_devuelveElProducto_siExiste() {
        // 1. PREPARAR: le digo al falso qué responder
        Producto pan = new Producto(1, "Pan", 2.0);
        when(repository.findById(1)).thenReturn(Optional.of(pan));

        // 2. EJECUTAR: llamo al método que quiero probar
        Optional<ProductoResponse> resultado = service.buscar(1);

        // 3. VERIFICAR: compruebo el resultado
        assertThat(resultado).isPresent();
        assertThat(resultado.get().nombre()).isEqualTo("Pan");
    }

    @Test
    void buscar_devuelveVacio_siNoExiste() {
        // 1. PREPARAR: le digo al falso qué responder
        when(repository.findById(99)).thenReturn(Optional.empty());

        // 2. EJECUTAR: llamo al método que quiero probar
        Optional<ProductoResponse> resultado = service.buscar(99);

        // 3. VERIFICAR: compruebo el resultado
        assertThat(resultado).isEmpty();
    }

    @Test
    void borrar_devuelveFalse_siNoExiste() {
        // 1. PREPARAR: le digo al falso qué responder
        when(repository.existsById(99)).thenReturn(false);

        // 2. EJECUTAR: llamo al método que quiero probar
        boolean resultado = service.borrar(99);

        // 3. VERIFICAR: compruebo el resultado
        assertThat(resultado).isFalse();

        verify(repository, never()).deleteById(99);   // "comprueba que NUNCA se llamó a deleteById"
    }

    @Test
    void borrar_devuelveTrue_siExiste() {
        // 1. PREPARAR: le digo al falso qué responder
        when(repository.existsById(1)).thenReturn(true);

        // 2. EJECUTAR: llamo al método que quiero probar
        boolean resultado = service.borrar(1);

        // 3. VERIFICAR: compruebo el resultado
        assertThat(resultado).isTrue();

        verify(repository).deleteById(1);   // "comprueba que se llamó a deleteById"
    }
}