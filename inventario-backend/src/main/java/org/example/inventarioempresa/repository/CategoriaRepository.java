package org.example.inventarioempresa.repository;

import org.example.inventarioempresa.model.Categoria;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
}

