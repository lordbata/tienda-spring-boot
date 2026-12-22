package com.aprende.tienda.usuario;

import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class UsuariosIniciales implements CommandLineRunner {

    private final UsuarioRepository repository;
    private final PasswordEncoder encoder;

    public UsuariosIniciales(UsuarioRepository repository, PasswordEncoder encoder) {
        this.repository = repository;
        this.encoder = encoder;
    }

    @Override
    public void run(String... args) {
        // TODO: si NO existe "admin", guárdalo con rol "ADMIN"
        if (!repository.findByUsername("admin").isPresent()) {
            Usuario admin = new Usuario();
            admin.setUsername("admin");
            admin.setPassword(encoder.encode("admin123"));
            admin.setRol("ADMIN");
            repository.save(admin);
        }

        if (!repository.findByUsername("pepe").isPresent()) {
        Usuario pepe = new Usuario();
            pepe.setUsername("pepe");
            pepe.setPassword(encoder.encode("pepe123"));
            pepe.setRol("USER");
            repository.save(pepe);
        }
    }
}