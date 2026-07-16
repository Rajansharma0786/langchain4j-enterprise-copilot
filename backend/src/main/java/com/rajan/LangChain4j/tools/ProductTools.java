package com.rajan.LangChain4j.tools;

import com.rajan.LangChain4j.service.ProductService;
import dev.langchain4j.agent.tool.P;
import dev.langchain4j.agent.tool.Tool;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class ProductTools {

    private final ProductService productService;

    @Tool(" Search products in the catalog by product name, partial name, or category. Use this when user asks product price, product availability, product list, or products like laptop, mobile, MacBook, iPhone, Dell, etc. Returns a limited list of matching products with price. ")
    public String searchProducts(@P("Product name, partial name, or category, for example Laptop, MacBook, iPhone, Mobile, Dell") String searchText) {
        System.out.println("PRODUCT SEARCH TOOL CALLED = " + searchText);
        return productService.searchProductPriceWithPagination(searchText, 0, 5);
    }
}