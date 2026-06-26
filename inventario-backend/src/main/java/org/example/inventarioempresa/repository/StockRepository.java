package org.example.inventarioempresa.repository;

import org.example.inventarioempresa.model.Stock;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StockRepository extends JpaRepository<Stock, Long> {
}

