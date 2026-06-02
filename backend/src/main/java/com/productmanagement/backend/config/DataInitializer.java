package com.productmanagement.backend.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.productmanagement.backend.entity.Product;
import com.productmanagement.backend.entity.User;
import com.productmanagement.backend.repository.ProductRepository;
import com.productmanagement.backend.repository.UserRepository;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        // Seed default user
        if (userRepository.count() == 0) {
            User admin = new User();
            admin.setName("Admin User");
            admin.setEmail("admin@example.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            userRepository.save(admin);
            System.out.println("Default user seeded: admin@example.com / admin123");
        }

        // Seed default products
        if (productRepository.count() == 0) {
            Product p1 = new Product();
            p1.setName("Wireless Headphones");
            p1.setPrice(2999.00);
            p1.setCategory("Electronics");
            p1.setStock(15);
            p1.setDescription("Premium noise-canceling over-ear wireless headphones.");
            productRepository.save(p1);

            Product p2 = new Product();
            p2.setName("Leather Jacket");
            p2.setPrice(4999.00);
            p2.setCategory("Clothing");
            p2.setStock(5);
            p2.setDescription("Genuine vintage black leather motorcycle jacket.");
            productRepository.save(p2);

            Product p3 = new Product();
            p3.setName("Organic Green Tea");
            p3.setPrice(350.00);
            p3.setCategory("Food");
            p3.setStock(45);
            p3.setDescription("100% certified organic soothing green tea bags.");
            productRepository.save(p3);

            Product p4 = new Product();
            p4.setName("Smart Watch");
            p4.setPrice(8999.00);
            p4.setCategory("Electronics");
            p4.setStock(8);
            p4.setDescription("Water-resistant smart watch with heart rate tracking.");
            productRepository.save(p4);

            System.out.println("Mock products seeded successfully.");
        }
    }
}
