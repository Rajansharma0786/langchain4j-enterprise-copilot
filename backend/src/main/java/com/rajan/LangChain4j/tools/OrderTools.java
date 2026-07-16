package com.rajan.LangChain4j.tools;

import com.rajan.LangChain4j.service.OrderService;
import dev.langchain4j.agent.tool.P;
import dev.langchain4j.agent.tool.Tool;
import org.springframework.stereotype.Component;

@Component
public class OrderTools {
    private final OrderService orderService;

    public OrderTools(OrderService orderService) {
        this.orderService = orderService;
    }

    @Tool("""
        Get order status, tracking number, shipment status,
        delivery status and customer details using order ID.
        Use this when the user asks to track an order
        or asks for order details.
        """)
    public String getOrderDetails(
            @P("Order ID, for example ORD-101")
            String orderId) {

        System.out.println("ORDER LOOKUP TOOL CALLED = " + orderId);

        return orderService.getOrderDetails(orderId);
    }

    @Tool("Preview a customer name change for an order before updating the database. Use this when user asks to change or update customer name. This tool does not update the database. ")
    public String previewCustomerNameChange(@P("Order ID, for example ORD-101") String orderId, @P("New customer name requested by user") String newCustomerName) {
        System.out.println("ORDER PREVIEW TOOL CALLED = " + orderId + ", " + newCustomerName);
        return orderService.previewAddressChange(orderId, newCustomerName);
    }

    @Tool(" Update customer name for an order in the database. Use this only after the user clearly confirms the change. Do not use this for preview or checking order details. ")
    public String updateCustomerName(@P("Order ID, for example ORD-101") String orderId, @P("Confirmed new customer name") String newCustomerName) {
        System.out.println("ORDER UPDATE TOOL CALLED = " + orderId + ", " + newCustomerName);
        return orderService.updateDeliveryAddress(orderId, newCustomerName);
    }
}