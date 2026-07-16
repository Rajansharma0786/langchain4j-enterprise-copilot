package com.rajan.LangChain4j.service;

import com.rajan.LangChain4j.entity.Product;
import com.rajan.LangChain4j.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.stream.Collectors;

@Service
@Slf4j
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository repository;

    public String searchProductPriceWithPagination(String searchText, int page, int size) {
        log.info("SEARCHING PRODUCT = {}, Page = {}, Size = {}", searchText, page, size);

        // Create Pageable object
        Pageable pageable = PageRequest.of(page, size, Sort.by("price").ascending());

        // Get paginated results
        Page<Product> productPage = repository.findByNameContainingIgnoreCaseOrCategoryContainingIgnoreCase(
                searchText,
                searchText,
                pageable
        );

        log.info("FOUND PRODUCTS = {}, Total Pages = {}",
                productPage.getTotalElements(),
                productPage.getTotalPages());

        if (productPage.isEmpty()) {
            return String.format("No products found matching '%s'.", searchText);
        }

        // Build response with pagination info
        StringBuilder response = new StringBuilder();

        // Add pagination metadata
        response.append(String.format("📊 Found %d products (Page %d of %d)\n\n",
                productPage.getTotalElements(),
                productPage.getNumber() + 1,  // Page numbers are 0-based
                productPage.getTotalPages()));

        // Add products
        response.append(productPage.getContent().stream()
                .limit(5)
                .map(product -> String.format(
                        "• %s [%s] costs $%.2f",
                        product.getName(),
                        product.getCategory(),
                        product.getPrice()
                ))
                .collect(Collectors.joining("\n")));

        // Add navigation info
        if (productPage.hasNext()) {
            response.append(String.format("\n\n👉 Next page: %d", productPage.getNumber() + 2));
        }
        if (productPage.hasPrevious()) {
            response.append(String.format("\n👈 Previous page: %d", productPage.getNumber()));
        }

        return response.toString();
    }
}