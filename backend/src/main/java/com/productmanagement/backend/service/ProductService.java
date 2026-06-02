package com.productmanagement.backend.service;

import java.util.List;

import com.productmanagement.backend.dto.ProductRequest;
import com.productmanagement.backend.entity.Product;

public interface ProductService {

    Product createProduct(ProductRequest request);

    List<Product> getAllProducts();

    Product getProductById(Long id);

    Product updateProduct(Long id, ProductRequest request);

    void deleteProduct(Long id);
    
    List<Product> getProductsByCategory(String category);

    List<Product> searchProducts(String keyword);
}