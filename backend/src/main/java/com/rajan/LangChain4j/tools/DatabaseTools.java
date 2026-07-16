package com.rajan.LangChain4j.tools;


import com.rajan.LangChain4j.dto.response.OrderTrackingResponse;
import com.rajan.LangChain4j.repository.OrderRepository;
import dev.langchain4j.agent.tool.P;
import dev.langchain4j.agent.tool.Tool;
import org.springframework.stereotype.Component;

@Component
public class DatabaseTools {

    private final OrderRepository orderRepository;

    public DatabaseTools(OrderRepository orderRepository) {
        this.orderRepository = orderRepository;
    }

    @Tool("Get order tracking details with OrderId")
    public OrderTrackingResponse getOrderDetails(@P("Get Details of status  and Tracking Number with the help of OrderId (eg . ORD-101,1,ORD-001") String orderId) {
        return orderRepository.findById(orderId)
                .map(order -> new OrderTrackingResponse(
                        order.getOrderId(),
                        order.getStatus(),
                        order.getTrackingNumber()
                ))
                .orElse(null);
    }
}

