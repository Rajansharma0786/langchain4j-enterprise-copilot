package com.rajan.LangChain4j.entity;


import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Table(name = "orders")
@Entity
@Setter
public class CustomerOrder {
    @Id
    private String orderId;
    private String status;
    private String customerName;
    private String trackingNumber;
    // Getters and Setters...
}