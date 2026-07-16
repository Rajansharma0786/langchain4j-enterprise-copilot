package com.rajan.LangChain4j.service;

import com.rajan.LangChain4j.entity.CustomerOrder;
import com.rajan.LangChain4j.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;

    @Transactional(readOnly = true)
    public String previewAddressChange(String orderId, String newAddress) {
        CustomerOrder order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        return "Please confirm: change address for order "
                + orderId + " to: " + newAddress;
    }

    @Transactional
    public String updateDeliveryAddress(String orderId, String customerName) {

        CustomerOrder order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.setCustomerName(customerName);

        orderRepository.save(order);

        return "Customer name updated successfully for order " + orderId;
    }

    @Transactional(readOnly = true)
    public String getOrderDetails(String orderId) {

        CustomerOrder order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new RuntimeException("Order not found with ID: " + orderId));

        return String.format(
                "Order %s belongs to %s. Current status is %s. Tracking number is %s.",
                order.getOrderId(),
                order.getCustomerName(),
                order.getStatus(),
                order.getTrackingNumber()
        );
    }
}
