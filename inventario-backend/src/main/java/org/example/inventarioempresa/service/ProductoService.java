package org.example.inventarioempresa.service;

import org.example.inventarioempresa.model.Producto;
import org.example.inventarioempresa.repository.ProductoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class ProductoService {

    private final ProductoRepository productoRepository;

    public ProductoService(ProductoRepository productoRepository) {
        this.productoRepository = productoRepository;
    }

    public Producto createProducto(Producto producto) {
        return productoRepository.save(producto);
    }

    public List<Producto> getAllProductos() {
        return productoRepository.findAll();
    }

    public Optional<Producto> getProductoById(Long id) {
        return productoRepository.findById(id);
    }

    public Optional<Producto> updateProducto(Long id, Producto datos) {
        return productoRepository.findById(id).map(existing -> {
            existing.setNombre(datos.getNombre());
            existing.setDescripcion(datos.getDescripcion());
            existing.setPrecio(datos.getPrecio());
            existing.setCategoria(datos.getCategoria());
            existing.setProveedor(datos.getProveedor());
            return productoRepository.save(existing);
        });
    }

    public boolean deleteProducto(Long id) {
        return productoRepository.findById(id).map(p -> {
            productoRepository.deleteById(id);
            return true;
        }).orElse(false);
    }
}

